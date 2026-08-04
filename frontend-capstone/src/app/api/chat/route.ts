import {
  streamText,
  convertToModelMessages,
  stepCountIs,
} from "ai";

import { model, SYSTEM_PROMPT } from "@/lib/ai";
import { analyzeProject } from "@/lib/tools/analyze-project";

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

      system: `${SYSTEM_PROMPT}

You have access to a tool called analyzeProject.

Use the analyzeProject tool when the user asks you to:
- analyze a project
- evaluate a project
- score a project
- review a frontend project
- assess project quality

When using the tool, provide:
1. A clear project name.
2. A concise project description based on the user's request.

After receiving the tool result, explain the result clearly and
highlight the most important strengths and improvements.`,

      messages: modelMessages,

      tools: {
        analyzeProject,
      },

      stopWhen: stepCountIs(3),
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