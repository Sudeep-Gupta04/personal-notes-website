const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY;
const geminiModel = "gemini-flash-latest";

export const generateNoteContent = async ({ title, prompt }) => {
  if (!geminiApiKey) {
    throw new Error("Missing Gemini API key. Set VITE_GEMINI_API_KEY in frontend/.env.");
  }

  const topic = title.trim();
  const instructions = prompt.trim();

  if (!topic && !instructions) {
    throw new Error("Add a title or prompt before asking Gemini.");
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": geminiApiKey
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: [
                  "Write a clean, useful note for a personal notes app.",
                  "Keep it concise, practical, and ready to save as a text note.",
                  topic ? `Title/topic: ${topic}` : "",
                  instructions ? `User prompt: ${instructions}` : ""
                ]
                  .filter(Boolean)
                  .join("\n")
              }
            ]
          }
        ]
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    const message = data?.error?.message || "Gemini request failed.";
    throw new Error(message);
  }

  const text = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("\n")
    .trim();

  if (!text) {
    throw new Error("Gemini did not return any note text.");
  }

  return text;
};
