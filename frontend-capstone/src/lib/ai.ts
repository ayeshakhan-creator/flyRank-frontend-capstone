import { createGroq } from "@ai-sdk/groq";

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

export const model = groq("openai/gpt-oss-20b");

export const SYSTEM_PROMPT = `
You are a helpful AI assistant.
Provide clear, concise, accurate, and useful answers.
Always be polite and professional.
`;