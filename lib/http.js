// Small helpers shared by the API routes.

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

// If ACCESS_CODE is set, every request must carry it in the x-access-code header.
function checkAccess(req, res) {
  const code = process.env.ACCESS_CODE;
  if (!code) return true;
  if ((req.headers["x-access-code"] || "") === code) return true;
  send(res, 401, { error: "Enter the team access code to use the checker.", need_code: true });
  return false;
}

module.exports = { send, checkAccess };
