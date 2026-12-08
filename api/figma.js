// Renders a Figma frame with the Figma REST API, scales it to 1100px wide and returns it as JPEG slices.
// Large frames come back over several calls: pass ?from=<index> to continue where the last call stopped.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const { send, checkAccess } = require("../lib/http");

const WIDTH = 1100, SLICE = 1800, MAX_BYTES = 3_000_000;

function parse(u) {
  const m = String(u || "").match(/figma\.com\/(?:design|file|proto)\/([0-9a-zA-Z]{22,128})(?:\/branch\/([0-9a-zA-Z]{22,128}))?[^?#]*(?:\?([^#]*))?/);
  if (!m) return null;
  const node = new URLSearchParams(m[3] || "").get("node-id");
  return { fileKey: m[2] || m[1], nodeId: node ? decodeURIComponent(node).replace("-", ":") : null };
}

async function figma(url, token) {
  const r = await fetch(url, { headers: { "X-Figma-Token": token } });
  const j = await r.json().catch(() => ({}));
  if (r.status === 403 || r.status === 401) throw Object.assign(new Error("The server's Figma token can't open this file. Make sure the token's account has access to it."), { status: 403 });
  if (r.status === 404) throw Object.assign(new Error("Figma couldn't find that file or frame."), { status: 404 });
  if (!r.ok || j.err) throw Object.assign(new Error(j.err || `Figma error ${r.status}`), { status: 502 });
  return j;
}

async function render(f, token) {
  const cache = path.join("/tmp", `fig-${f.fileKey}-${f.nodeId.replace(/[^0-9a-zA-Z]/g, "_")}.png`);
  try {
    const st = fs.statSync(cache);
    if (Date.now() - st.mtimeMs < 10 * 60 * 1000) return { buf: fs.readFileSync(cache), name: fs.existsSync(cache + ".name") ? fs.readFileSync(cache + ".name", "utf8") : "Figma frame" };
  } catch (e) {}
  const ids = encodeURIComponent(f.nodeId);
  const meta = await figma(`https://api.figma.com/v1/files/${f.fileKey}/nodes?ids=${ids}&depth=1`, token);
  const doc = meta.nodes?.[f.nodeId]?.document;
  if (!doc) throw Object.assign(new Error("That frame wasn't found in the file. Copy the link to the frame again."), { status: 404 });
  const box = doc.absoluteBoundingBox || { width: WIDTH, height: 4000 };
  let scale = Math.min(2, Math.max(0.05, WIDTH / box.width));
  // Figma caps renders around 32 megapixels; stay under it.
  const mp = (box.width * scale) * (box.height * scale);
  if (mp > 30e6) scale *= Math.sqrt(30e6 / mp);
  const img = await figma(`https://api.figma.com/v1/images/${f.fileKey}?ids=${ids}&format=png&scale=${scale.toFixed(3)}`, token);
  const url = img.images?.[f.nodeId];
  if (!url) throw Object.assign(new Error("Figma didn't render that frame. Try a smaller frame."), { status: 502 });
  const pr = await fetch(url);
  if (!pr.ok) throw Object.assign(new Error("Couldn't download the rendered frame from Figma."), { status: 502 });
  const buf = await sharp(Buffer.from(await pr.arrayBuffer()), { limitInputPixels: false })
    .resize({ width: WIDTH, withoutEnlargement: false })
    .flatten({ background: "#ffffff" })
    .png()
    .toBuffer();
  try { fs.writeFileSync(cache, buf); fs.writeFileSync(cache + ".name", doc.name || "Figma frame"); } catch (e) {}
  return { buf, name: doc.name || "Figma frame" };
}

module.exports = async (req, res) => {
  if (!checkAccess(req, res)) return;
  const token = process.env.FIGMA_TOKEN;
  if (!token) return send(res, 500, { error: "Figma links aren't set up: the server has no FIGMA_TOKEN." });
  const q = new URL(req.url, "http://x").searchParams;
  const f = parse(q.get("url"));
  if (!f) return send(res, 400, { error: "That isn't a Figma design link." });
  if (!f.nodeId || f.nodeId === "0:1") return send(res, 400, { error: "Link to the frame itself: select it in Figma, then Copy link to selection." });
  try {
    const { buf, name } = await render(f, token);
    const { height } = await sharp(buf).metadata();
    const total = Math.max(1, Math.ceil(height / SLICE));
    const from = Math.min(Math.max(0, Number(q.get("from")) || 0), total - 1);
    const slices = [];
    let bytes = 0, i = from;
    for (; i < total; i++) {
      const top = i * SLICE, h = Math.min(SLICE, height - top);
      const jpg = await sharp(buf).extract({ left: 0, top, width: WIDTH, height: h }).jpeg({ quality: 78 }).toBuffer();
      const b64 = jpg.toString("base64");
      if (slices.length && bytes + b64.length > MAX_BYTES) break;
      slices.push(b64);
      bytes += b64.length;
    }
    send(res, 200, { name, total, from, next: i < total ? i : null, slices });
  } catch (e) {
    send(res, e.status || 500, { error: e.message });
  }
};
