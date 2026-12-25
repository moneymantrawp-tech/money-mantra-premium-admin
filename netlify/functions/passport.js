exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ ok: false, error: "Method not allowed" }) };
  }
  const url = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!url) return { statusCode: 500, body: JSON.stringify({ ok: false, error: "GOOGLE_APPS_SCRIPT_URL is not configured in Netlify." }) };
  try {
    const upstream = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: event.body || "{}"
    });
    const body = await upstream.text();
    return { statusCode: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body };
  } catch (err) {
    return { statusCode: 502, body: JSON.stringify({ ok: false, error: "Could not reach Google Apps Script: " + err.message }) };
  }
};
