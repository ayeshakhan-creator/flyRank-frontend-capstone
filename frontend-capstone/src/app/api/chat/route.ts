import {
  streamText,
  convertToModelMessages,
} from "ai";

import { model, SYSTEM_PROMPT } from "@/lib/ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    console.log(
      "GROQ KEY:",
      process.env.GROQ_API_KEY ? "Loaded ✅" : "Missing ❌"
    );

    console.log("UI MESSAGES:", messages);

    const modelMessages = await convertToModelMessages(messages);

    console.log("MODEL MESSAGES:", modelMessages);

    const result = streamText({
      model,
      system: SYSTEM_PROMPT,
      messages: modelMessages,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("========== CHAT ERROR ==========");
    console.error(error);

    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      {
        status: 500,
      }
    );
  }
}