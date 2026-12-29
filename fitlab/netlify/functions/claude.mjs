// Puente entre FITLAB y la IA de Anthropic. La clave va en la variable ANTHROPIC_API_KEY de Netlify.
export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const body = await req.json();

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: body.max_tokens || 1000,
        messages: body.messages,
      }),
    });

    const data = await response.json();
    console.log("Claude status:", response.status);

    if (!response.ok) {
      console.error("Claude API error:", JSON.stringify(data));
      return Response.json({ error: JSON.stringify(data) }, { status: 500 });
    }

    return Response.json(data);
  } catch (err) {
    console.error("Function error:", err.message);
    return Response.json({ error: err.message }, { status: 500 });
  }
};
