import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";

async function chatWithAI(model, messages = []) {
  const { text } = await generateText({
    model: groq(model || "openai/gpt-oss-20b"),
    messages,
  });

  return { role: "assistant", content: text };
}

export { chatWithAI };
