// Sends one batch of mockup slices to the Anthropic API with Jeremy's rules and returns the raw reply text.
const { buildPrompt } = require("../lib/rules");
const { send, checkAccess } = require("../lib/http");

const MAX_IMAGES = 4;

module.exports = async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Use POST." });
  if (!checkAccess(req, res)) return;
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return send(res, 500, { error: "The server has no ANTHROPIC_API_KEY set." });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const images = Array.isArray(body.images) ? body.images : [];
  if (!images.length) return send(res, 400, { error: "No images were sent." });
  if (images.length > MAX_IMAGES) return send(res, 400, { error: `At most ${MAX_IMAGES} images per batch.` });
  for (const im of images) {
    if (typeof im.data !== "string" || !/^[A-Za-z0-9+/=]+$/.test(im.data.slice(0, 200))) {
      return send(res, 400, { error: "An image wasn't valid base64 JPEG/PNG data." });
    }
  }

  const prompt = buildPrompt({
    pageType: body.pageType,
    doc: body.doc,
    custom: body.custom,
    images: images.map((im, i) => ({ n: Number(im.n) || i + 1, label: im.label })),
    batch: body.batch
  });

  const content = [
    ...images.map(im => ({
      type: "image",
      source: { type: "base64", media_type: im.type === "image/png" ? "image/png" : "image/jpeg", data: im.data }
    })),
    { type: "text", text: prompt }
  ];

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
        max_tokens: 6000,
        messages: [{ role: "user", content }]
      })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      const msg = j?.error?.message || `Anthropic API error ${r.status}`;
      const status = r.status === 429 || r.status === 529 ? 429 : 502;
      return send(res, status, { error: status === 429 ? "The AI service is busy. Wait a minute and run again." : msg });
    }
    const text = (j.content || []).filter(b => b.type === "text").map(b => b.text).join("");
    send(res, 200, { text, truncated: j.stop_reason === "max_tokens" });
  } catch (e) {
    send(res, 502, { error: "Couldn't reach the AI service: " + e.message });
  }
};
