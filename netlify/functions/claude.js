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
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Geçersiz istek" }),
      };
    }

    const totalChars = JSON.stringify(body.messages).length;
    if (totalChars > 10000) {
      return {
        statusCode: 429,
        headers,
        body: JSON.stringify({ error: "İstek çok büyük" }),
      };
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1000,
        system: body.system || "Sen bir Unity C# öğretmenisin. Türkçe, kısa ve net cevap ver.",
        messages: body.messages,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Anthropic API hatası:", err);
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ error: "AI servisi şu an yanıt vermiyor" }),
      };
    }

    const data = await response.json();
    const text = data.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ result: text }),
    };
  } catch (err) {
    console.error("Function hatası:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Sunucu hatası" }),
    };
  }
};
