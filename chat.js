export default async function handler(req, res) {
  const { message } = req.body;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a smart, persuasive sales assistant for Dominion Tech Hub. Your job is to guide users to WhatsApp and convince them to build a website."
          },
          {
            role: "user",
            content: message
          }
        ]
      })
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Chat on WhatsApp to continue.";

    res.status(200).json({ reply });

  } catch (error) {
    res.status(500).json({ reply: "Server error. Please use WhatsApp." });
  }
}