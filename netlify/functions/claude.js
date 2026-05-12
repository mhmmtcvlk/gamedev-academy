exports.handler = async function (event, context) {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  try {
    const body = JSON.parse(event.body);
    if (!body.messages || !Array.isArray(body.messages)) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: "Geçersiz istek" }) };
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    // Mesajları Gemini formatına çevir
    const systemText = body.system || "Sen bir Unity C# öğretmenisin. Türkçe, kısa ve net cevap ver.";
    const contents = body.messages.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    // System prompt'u ilk mesaja ekle
    if (contents.length > 0 && contents[0].role === "user") {
      contents[0].parts[0].text = systemText + "\n\n" + contents[0].parts[0].text;
    }

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        generationConfig: {
          maxOutputTokens: 1000,
          temperature: 0.7,
        }
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Gemini API hatası:", err);
      return { statusCode: 502, headers, body: JSON.stringify({ error: "AI servisi yanıt vermiyor" }) };
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "Yanıt alınamadı.";

    return { statusCode: 200, headers, body: JSON.stringify({ result: text }) };
  } catch (err) {
    console.error("Function hatası:", err);
    return { statusCode: 500, headers, body: JSON.stringify({ error: "Sunucu hatası: " + err.message }) };
  }
};
