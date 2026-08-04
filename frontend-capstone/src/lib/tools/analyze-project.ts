import { tool } from "ai";
import { z } from "zod";

type WebsiteAnalysisResult = {
  success: boolean;
  url: string;
  title?: string;
  description?: string;
  keywords?: string[];
  titleLength?: number;
  descriptionLength?: number;
  hasTitle?: boolean;
  hasDescription?: boolean;
  hasKeywords?: boolean;
  score?: number;
  strengths?: string[];
  improvements?: string[];
  summary?: string;
  error?: string;
};

export const analyzeProject = tool({
  description:
    "Analyzes a website URL by fetching the page and inspecting its SEO metadata, including title, meta description, keywords, and basic SEO quality.",

  inputSchema: z.object({
    url: z
      .string()
      .trim()
      .describe(
        "The complete website URL to analyze, including https:// or http://."
      ),

    projectName: z
      .string()
      .trim()
      .optional()
      .describe(
        "Optional name of the website or project."
      ),

    projectDescription: z
      .string()
      .trim()
      .optional()
      .describe(
        "Optional short description of the website or project."
      ),
  }),

  execute: async ({
    url,
    projectName,
    projectDescription,
  }): Promise<WebsiteAnalysisResult> => {
    /* =====================================================
       1. VALIDATE URL
    ====================================================== */

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(url);

      if (
        parsedUrl.protocol !== "http:" &&
        parsedUrl.protocol !== "https:"
      ) {
        return {
          success: false,
          url,
          error:
            "Invalid URL protocol. Please provide a website URL starting with http:// or https://.",
        };
      }
    } catch {
      return {
        success: false,
        url,
        error:
          "The provided URL is invalid. Please enter a complete website URL, for example https://example.com.",
      };
    }

    /* =====================================================
       2. FETCH WEBSITE
    ====================================================== */

    let response: Response;

    try {
      response = await fetch(parsedUrl.toString(), {
        method: "GET",
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; AI-Website-Analyzer/1.0)",
          Accept:
            "text/html,application/xhtml+xml",
        },

        // Prevent unnecessarily long requests
        signal: AbortSignal.timeout(10000),

        // Avoid serving an old cached response
        cache: "no-store",
      });
    } catch (error) {
      console.error(
        "Website fetch failed:",
        error
      );

      return {
        success: false,
        url: parsedUrl.toString(),
        error:
          "The website could not be reached. Please check the URL and make sure the website is online and publicly accessible.",
      };
    }

    /* =====================================================
       3. CHECK HTTP STATUS
    ====================================================== */

    if (!response.ok) {
      return {
        success: false,
        url: parsedUrl.toString(),
        error: `The website returned HTTP ${response.status} (${response.statusText}). Please check the URL or try again later.`,
      };
    }

    /* =====================================================
       4. CHECK CONTENT TYPE
    ====================================================== */

    const contentType =
      response.headers.get("content-type") || "";

    if (
      !contentType.includes("text/html") &&
      !contentType.includes("application/xhtml+xml")
    ) {
      return {
        success: false,
        url: parsedUrl.toString(),
        error:
          "The URL did not return an HTML webpage. Please provide a publicly accessible website page.",
      };
    }

    /* =====================================================
       5. READ HTML
    ====================================================== */

    let html: string;

    try {
      html = await response.text();
    } catch (error) {
      console.error(
        "HTML reading failed:",
        error
      );

      return {
        success: false,
        url: parsedUrl.toString(),
        error:
          "The website was reached, but its HTML content could not be read.",
      };
    }

    if (!html.trim()) {
      return {
        success: false,
        url: parsedUrl.toString(),
        error:
          "The website returned an empty HTML document.",
      };
    }

    /* =====================================================
       6. EXTRACT TITLE
    ====================================================== */

    const titleMatch = html.match(
      /<title[^>]*>([\s\S]*?)<\/title>/i
    );

    const title = titleMatch
      ? cleanHtmlText(titleMatch[1])
      : "";

    /* =====================================================
       7. EXTRACT META DESCRIPTION
    ====================================================== */

    const description =
      extractMetaContent(
        html,
        "description"
      );

    /* =====================================================
       8. EXTRACT META KEYWORDS
    ====================================================== */

    const keywordsContent =
      extractMetaContent(
        html,
        "keywords"
      );

    const keywords = keywordsContent
      ? keywordsContent
          .split(",")
          .map((keyword) =>
            cleanHtmlText(keyword)
          )
          .filter(Boolean)
      : [];

    /* =====================================================
       9. SEO CHECKS
    ====================================================== */

    const hasTitle = title.length > 0;

    const hasDescription =
      description.length > 0;

    const hasKeywords =
      keywords.length > 0;

    const titleLength = title.length;

    const descriptionLength =
      description.length;

    /* =====================================================
       10. ADDITIONAL SEO CHECKS
    ====================================================== */

    const hasCanonical =
      /<link[^>]+rel=["']canonical["'][^>]*>/i.test(
        html
      );

    const hasViewport =
      /<meta[^>]+name=["']viewport["'][^>]*>/i.test(
        html
      );

    const hasRobots =
      /<meta[^>]+name=["']robots["'][^>]*>/i.test(
        html
      );

    const hasOpenGraph =
      /<meta[^>]+property=["']og:/i.test(
        html
      );

    const hasTwitterCard =
      /<meta[^>]+name=["']twitter:/i.test(
        html
      );

    const hasH1 =
      /<h1\b[^>]*>/i.test(html);

    /* =====================================================
       11. CALCULATE SCORE
    ====================================================== */

    let score = 0;

    // Basic title
    if (hasTitle) {
      score += 20;

      // Ideal-ish title length
      if (
        titleLength >= 30 &&
        titleLength <= 60
      ) {
        score += 5;
      }
    }

    // Meta description
    if (hasDescription) {
      score += 20;

      if (
        descriptionLength >= 70 &&
        descriptionLength <= 160
      ) {
        score += 5;
      }
    }

    // Keywords
    if (hasKeywords) {
      score += 10;
    }

    // Canonical
    if (hasCanonical) {
      score += 10;
    }

    // Viewport
    if (hasViewport) {
      score += 10;
    }

    // Robots
    if (hasRobots) {
      score += 5;
    }

    // Open Graph
    if (hasOpenGraph) {
      score += 5;
    }

    // Twitter Card
    if (hasTwitterCard) {
      score += 5;
    }

    // H1
    if (hasH1) {
      score += 5;
    }

    score = Math.min(
      100,
      Math.max(0, score)
    );

    /* =====================================================
       12. STRENGTHS
    ====================================================== */

    const strengths: string[] = [];

    if (hasTitle) {
      strengths.push(
        "The page has a title tag."
      );
    }

    if (hasDescription) {
      strengths.push(
        "The page has a meta description."
      );
    }

    if (hasKeywords) {
      strengths.push(
        "The page includes meta keywords."
      );
    }

    if (hasCanonical) {
      strengths.push(
        "A canonical URL is defined."
      );
    }

    if (hasOpenGraph) {
      strengths.push(
        "Open Graph metadata is available."
      );
    }

    if (hasTwitterCard) {
      strengths.push(
        "Twitter Card metadata is available."
      );
    }

    if (hasH1) {
      strengths.push(
        "The page contains an H1 heading."
      );
    }

    if (strengths.length === 0) {
      strengths.push(
        "The website is reachable and returns valid HTML."
      );
    }

    /* =====================================================
       13. IMPROVEMENTS
    ====================================================== */

    const improvements: string[] = [];

    if (!hasTitle) {
      improvements.push(
        "Add a unique and descriptive title tag."
      );
    } else if (
      titleLength < 30 ||
      titleLength > 60
    ) {
      improvements.push(
        "Review the title length and keep it concise and descriptive."
      );
    }

    if (!hasDescription) {
      improvements.push(
        "Add a unique meta description."
      );
    } else if (
      descriptionLength < 70 ||
      descriptionLength > 160
    ) {
      improvements.push(
        "Review the meta description length and keep it around 70–160 characters."
      );
    }

    if (!hasKeywords) {
      improvements.push(
        "Consider adding relevant keywords where appropriate."
      );
    }

    if (!hasCanonical) {
      improvements.push(
        "Add a canonical URL to help prevent duplicate-content issues."
      );
    }

    if (!hasRobots) {
      improvements.push(
        "Consider adding a robots meta directive or robots.txt strategy."
      );
    }

    if (!hasOpenGraph) {
      improvements.push(
        "Add Open Graph metadata for better social sharing previews."
      );
    }

    if (!hasTwitterCard) {
      improvements.push(
        "Add Twitter Card metadata for improved social previews."
      );
    }

    if (!hasH1) {
      improvements.push(
        "Add a clear H1 heading to improve page structure."
      );
    }

    if (improvements.length === 0) {
      improvements.push(
        "No major basic SEO metadata issues were detected."
      );
    }

    /* =====================================================
       14. SUMMARY
    ====================================================== */

    let summary: string;

    if (score >= 85) {
      summary =
        "The website has a strong basic SEO foundation with most important metadata checks passing.";
    } else if (score >= 65) {
      summary =
        "The website has a solid SEO foundation, but several metadata and optimization improvements are recommended.";
    } else if (score >= 40) {
      summary =
        "The website is reachable, but several important SEO elements need improvement.";
    } else {
      summary =
        "The website is reachable but has significant basic SEO metadata gaps.";
    }

    /* =====================================================
       15. RETURN STRUCTURED RESULT
    ====================================================== */

    return {
      success: true,

      url: parsedUrl.toString(),

      title:
        title ||
        projectName ||
        "Untitled Website",

      description:
        description ||
        projectDescription ||
        "",

      keywords,

      titleLength,

      descriptionLength,

      hasTitle,

      hasDescription,

      hasKeywords,

      score,

      strengths,

      improvements,

      summary,
    };
  },
});

/* =========================================================
   HELPER: EXTRACT META CONTENT
========================================================= */

function extractMetaContent(
  html: string,
  name: string
): string {
  const escapedName =
    name.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

  // Handles:
  // <meta name="description" content="...">
  // <meta content="..." name="description">

  const patterns = [
    new RegExp(
      `<meta[^>]+name=["']${escapedName}["'][^>]+content=["']([^"']*)["'][^>]*>`,
      "i"
    ),

    new RegExp(
      `<meta[^>]+content=["']([^"']*)["'][^>]+name=["']${escapedName}["'][^>]*>`,
      "i"
    ),
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);

    if (match?.[1]) {
      return cleanHtmlText(match[1]);
    }
  }

  return "";
}

/* =========================================================
   HELPER: CLEAN HTML TEXT
========================================================= */

function cleanHtmlText(
  value: string
): string {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(
      /&nbsp;/gi,
      " "
    )
    .replace(
      /&amp;/gi,
      "&"
    )
    .replace(
      /&quot;/gi,
      '"'
    )
    .replace(
      /&#39;/gi,
      "'"
    )
    .replace(
      /&lt;/gi,
      "<"
    )
    .replace(
      /&gt;/gi,
      ">"
    )
    .replace(
      /\s+/g,
      " "
    )
    .trim();
}