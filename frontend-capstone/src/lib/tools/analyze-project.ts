import { tool } from "ai";
import { z } from "zod";

export const analyzeProject = tool({
  description:
    "Analyzes a frontend project and returns a structured quality score, strengths, improvements, and summary.",

  inputSchema: z.object({
    projectName: z
      .string()
      .describe("The name of the project to analyze."),

    projectDescription: z
      .string()
      .describe(
        "A short description of the project's purpose, features, and technology."
      ),
  }),

  execute: async ({ projectName, projectDescription }) => {
    // Simulated analysis for the FE-07 structured tool demonstration.
    // In a production application, this could query a database,
    // inspect project metadata, or call another backend service.

    const descriptionLength = projectDescription.trim().length;

    const score = Math.min(
      95,
      Math.max(65, 70 + Math.floor(descriptionLength / 40))
    );

    const strengths = [
      "Clear project purpose",
      "Frontend-focused user experience",
      "AI integration potential",
    ];

    const improvements = [
      "Add more accessibility checks",
      "Improve loading and error states",
      "Add automated tests for important user flows",
    ];

    return {
      projectName,
      score,
      strengths,
      improvements,
      summary:
        score >= 85
          ? "The project has a strong foundation with good potential for further improvement."
          : "The project has a solid foundation, with several areas that can be improved.",
    };
  },
});