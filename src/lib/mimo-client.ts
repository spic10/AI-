import OpenAI from "openai";
import { z } from "zod";

import { AnalysisResponse } from "@/types/analysis";

const analysisSchema = z.object({
  projectName: z.string(),
  projectPitch: z.string(),
  executiveSummary: z.string(),
  keyFindings: z.array(z.string()).min(3).max(6),
  opportunityScore: z.number().min(0).max(100),
  riskScore: z.number().min(0).max(100),
  actionItems: z.array(z.string()).min(3).max(6),
  submissionChecklist: z.array(z.string()).min(4).max(8),
  recommendedDemoFlow: z.array(z.string()).min(3).max(6),
  sections: z.array(
    z.object({
      heading: z.string(),
      body: z.string(),
    }),
  ),
  evidence: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      quote: z.string(),
      source: z.string(),
      relevance: z.string(),
    }),
  ),
});

export type LiveAnalysisInput = {
  projectName: string;
  prompt: string;
  materials: Array<{
    title: string;
    source: string;
    content: string;
  }>;
};

function getClient() {
  const apiKey = process.env.MIMO_API_KEY || process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return null;
  }

  return new OpenAI({
    apiKey,
    baseURL: process.env.MIMO_BASE_URL || process.env.OPENAI_BASE_URL,
  });
}

export async function generateLiveAnalysis(
  input: LiveAnalysisInput,
): Promise<AnalysisResponse | null> {
  const client = getClient();

  if (!client) {
    return null;
  }

  const model =
    process.env.MIMO_MODEL || process.env.OPENAI_MODEL || "gpt-4.1-mini";

  const materialsText = input.materials
    .map(
      (material, index) =>
        `# Material ${index + 1}: ${material.title}\nSource: ${material.source}\n${material.content}`,
    )
    .join("\n\n");

  const systemPrompt = `You are an expert AI product strategist helping a founder submit a project to Xiaomi's MiMo Orbit creator incentive program.
Return strict JSON matching the requested schema.
Focus on long-context value, demonstrability, grounded evidence, and submission-ready copy.
All output must be in Simplified Chinese except quoted evidence which should keep the original wording from materials when appropriate.`;

  const userPrompt = `Project name: ${input.projectName}

Task:
${input.prompt}

Materials:
${materialsText}`;

  const completion = await client.responses.create({
    model,
    input: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "analysis_report",
        schema: {
          type: "object",
          additionalProperties: false,
          properties: {
            projectName: { type: "string" },
            projectPitch: { type: "string" },
            executiveSummary: { type: "string" },
            keyFindings: {
              type: "array",
              items: { type: "string" },
              minItems: 3,
              maxItems: 6,
            },
            opportunityScore: { type: "number" },
            riskScore: { type: "number" },
            actionItems: {
              type: "array",
              items: { type: "string" },
              minItems: 3,
              maxItems: 6,
            },
            submissionChecklist: {
              type: "array",
              items: { type: "string" },
              minItems: 4,
              maxItems: 8,
            },
            recommendedDemoFlow: {
              type: "array",
              items: { type: "string" },
              minItems: 3,
              maxItems: 6,
            },
            sections: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                properties: {
                  heading: { type: "string" },
                  body: { type: "string" },
                },
                required: ["heading", "body"],
              },
            },
            evidence: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                properties: {
                  id: { type: "string" },
                  title: { type: "string" },
                  quote: { type: "string" },
                  source: { type: "string" },
                  relevance: { type: "string" },
                },
                required: ["id", "title", "quote", "source", "relevance"],
              },
            },
          },
          required: [
            "projectName",
            "projectPitch",
            "executiveSummary",
            "keyFindings",
            "opportunityScore",
            "riskScore",
            "actionItems",
            "submissionChecklist",
            "recommendedDemoFlow",
            "sections",
            "evidence",
          ],
        },
      },
    },
  });

  const rawText = completion.output_text;

  if (!rawText) {
    return null;
  }

  const parsed = analysisSchema.safeParse(JSON.parse(rawText));

  if (!parsed.success) {
    return null;
  }

  return {
    mode: "live",
    generatedAt: new Date().toISOString(),
    ...parsed.data,
  };
}
