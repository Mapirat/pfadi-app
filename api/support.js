const languageNames = {
  de: "German",
  en: "English",
  es: "Spanish",
  fr: "French",
  pt: "Portuguese",
  ru: "Russian"
};

function isAllowedOrigin(origin) {
  if (!origin) return false;

  const allowedOrigins = [
    process.env.SITE_ORIGIN,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined
  ].filter(Boolean);

  return allowedOrigins.includes(origin);
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  if (!isAllowedOrigin(req.headers.origin)) {
    return res.status(403).json({ error: "origin_not_allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "not_configured" });
  }

  const contentType = req.headers["content-type"] || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return res.status(415).json({ error: "unsupported_media_type" });
  }

  const body = req.body;
  const language = body && Object.prototype.hasOwnProperty.call(languageNames, body.language)
    ? languageNames[body.language]
    : undefined;
  const rawMessages = body && body.messages;
  if (!language || !Array.isArray(rawMessages) || rawMessages.length < 1 || rawMessages.length > 8) {
    return res.status(400).json({ error: "invalid_request" });
  }

  const messages = [];
  let totalLength = 0;
  for (const item of rawMessages) {
    if (
      !item ||
      (item.role !== "user" && item.role !== "model") ||
      typeof item.text !== "string" ||
      !item.text.trim() ||
      item.text.length > 1200 ||
      (messages.length && messages[messages.length - 1].role === item.role)
    ) {
      return res.status(400).json({ error: "invalid_request" });
    }

    const text = item.text.trim();
    totalLength += text.length;
    if (totalLength > 6000) {
      return res.status(400).json({ error: "invalid_request" });
    }
    messages.push({ role: item.role, parts: [{ text }] });
  }

  if (messages[messages.length - 1].role !== "user") {
    return res.status(400).json({ error: "invalid_request" });
  }

  const requestBody = {
    systemInstruction: {
      parts: [{
        text: `You are a friendly, concise support assistant for a scouting website. Reply in ${language}. Help with general scouting topics, using this website, knots, outdoor cooking, and safe campfire awareness. Do not claim to represent a specific scout group or invent official information. Never ask for personal information such as a user's address, phone number, school, or exact location. For dangerous situations, tell the user to contact a trusted adult or local emergency services. For fire and outdoor safety, encourage adult supervision and following local rules.`
      }]
    },
    contents: messages,
    generationConfig: { maxOutputTokens: 500, temperature: 0.6 }
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal
    });
  } catch (error) {
    return res.status(502).json({ error: "upstream_unavailable" });
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    console.error("Gemini API returned HTTP status:", response.status);
    return res.status(502).json({ error: "upstream_error" });
  }

  let result;
  try {
    result = await response.json();
  } catch (error) {
    return res.status(502).json({ error: "invalid_upstream_response" });
  }

  const parts = result &&
    result.candidates &&
    result.candidates[0] &&
    result.candidates[0].content &&
    result.candidates[0].content.parts;
  const reply = Array.isArray(parts)
    ? parts.map((part) => part && typeof part.text === "string" ? part.text : "").join("").trim()
    : "";

  if (!reply) {
    return res.status(502).json({ error: "empty_upstream_response" });
  }

  return res.status(200).json({ reply });
};
