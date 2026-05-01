import { NextResponse } from "next/server";
import { z } from "zod";

import { buildDemoAnalysis } from "@/lib/demo-analysis";
import { generateLiveAnalysis } from "@/lib/mimo-client";

const requestSchema = z.object({
  projectName: z.string().min(1),
  prompt: z.string().min(1),
  materials: z
    .array(
      z.object({
        id: z.string(),
        title: z.string().min(1),
        source: z.string().min(1),
        content: z.string().min(1),
      }),
    )
    .min(1),
});

export async function POST(request: Request) {
  try {
    const payload = requestSchema.parse(await request.json());

    const liveAnalysis = await generateLiveAnalysis(payload);

    if (liveAnalysis) {
      return NextResponse.json(liveAnalysis);
    }

    const combinedText = payload.materials.map((item) => item.content).join("\n\n");
    const demoAnalysis = buildDemoAnalysis(
      payload.projectName,
      payload.prompt,
      combinedText,
    );

    return NextResponse.json(demoAnalysis);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "分析请求失败，请检查输入内容或环境变量配置。",
      },
      { status: 400 },
    );
  }
}
