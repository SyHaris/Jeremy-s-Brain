// Imports Jeremy's copy from a Google Doc or a Drive PDF that is shared "Anyone with the link".
// Google Docs come back as plain text; PDFs come back as base64 for the page to read with pdf.js.
const { send, checkAccess } = require("../lib/http");

const MAX_PDF = 3_000_000;

module.exports = async (req, res) => {
  if (!checkAccess(req, res)) return;
  const u = new URL(req.url, "http://x").searchParams.get("url") || "";
  const id = (u.match(/\/d\/([\w-]{20,})/) || u.match(/[?&]id=([\w-]{20,})/) || [])[1];
  if (!id) return send(res, 400, { error: "Paste a Google Docs or Google Drive file link." });

  const notShared = "Google wouldn't share that file. Set it to 'Anyone with the link can view', or upload it as a PDF.";
  try {
    if (/docs\.google\.com\/document/.test(u)) {
      const r = await fetch(`https://docs.google.com/document/d/${id}/export?format=txt`, { redirect: "follow" });
      const type = r.headers.get("content-type") || "";
      if (!r.ok || /text\/html/.test(type)) return send(res, 403, { error: notShared });
      const text = (await r.text()).replace(/^﻿/, "");
      return send(res, 200, { text: text.slice(0, 200000) });
    }
    const r = await fetch(`https://drive.google.com/uc?export=download&id=${id}`, { redirect: "follow" });
    const type = r.headers.get("content-type") || "";
    if (!r.ok || /text\/html/.test(type)) return send(res, 403, { error: notShared });
    const buf = Buffer.from(await r.arrayBuffer());
    if (/pdf/.test(type) || buf.slice(0, 5).toString() === "%PDF-") {
      if (buf.length > MAX_PDF) return send(res, 413, { error: "That PDF is over 3 MB. Upload it from your computer instead." });
      return send(res, 200, { pdf: buf.toString("base64") });
    }
    if (/^text\//.test(type)) return send(res, 200, { text: buf.toString("utf8").slice(0, 200000) });
    return send(res, 415, { error: "Only Google Docs, PDFs and text files can be imported." });
  } catch (e) {
    send(res, 502, { error: "Couldn't reach Google: " + e.message });
  }
};
