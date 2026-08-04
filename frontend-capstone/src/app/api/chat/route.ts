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
    const body = await req.json();

    const messages = body?.messages;

    if (!Array.isArray(messages)) {
      return Response.json(
        {
          error: "Invalid request. Messages are required.",
        },
        {
          status: 400,
        }
      );
    }

    console.log(
      "GROQ KEY:",
      process.env.GROQ_API_KEY
        ? "Loaded ✅"
        : "Missing ❌"
    );

    console.log("UI MESSAGES:", messages);

    const modelMessages =
      await convertToModelMessages(messages);

    console.log("MODEL MESSAGES:", modelMessages);

    const result = streamText({
      model,

      system: `${SYSTEM_PROMPT}

You are an AI Website and Project Analyzer.

You have access to a tool called analyzeProject.

IMPORTANT TOOL USAGE RULES:

Use the analyzeProject tool whenever the user asks you to:
- analyze a website
- analyze a project
- evaluate a website
- evaluate a project
- review a frontend project
- score a project
- inspect a project
- assess project quality
- check SEO or frontend quality
- analyze a URL

When the user provides a URL, treat that URL as the project or website to analyze.

Do not simply answer with a conversational response when the user clearly asks for an analysis.

If the analysis tool succeeds:
- Clearly present the returned analysis.
- Include the project name.
- Include the score if available.
- Include strengths.
- Include improvements.
- Include the summary.

If the analysis tool fails:
- Do not invent an analysis.
- Clearly explain that the analysis could not be completed.
- Tell the user that they can check the URL and try again.

Keep responses concise and useful.

The frontend displays special tool states while the tool is running, so use the tool instead of pretending that an analysis was completed.`,
      
      messages: modelMessages,

      tools: {
        analyzeProject,
      },

      stopWhen: stepCountIs(3),

      onError({ error }) {
        console.error(
          "========== STREAM ERROR =========="
        );
        console.error(error);
      },
    });

    return result.toUIMessageStreamResponse({
      onError(error) {
        console.error(
          "========== UI STREAM ERROR =========="
        );
        console.error(error);

        return error instanceof Error
          ? error.message
          : "The AI request failed. Please try again.";
      },
    });
  } catch (error) {
    console.error(
      "========== CHAT REQUEST ERROR =========="
    );
    console.error(error);

    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong while processing your request.",
      },
      {
        status: 500,
      }
    );
  }
}