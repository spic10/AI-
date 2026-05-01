import { AnalysisResponse } from "@/types/analysis";

const seedFindings = [
  "项目天然适合长上下文场景，因为它把多份资料合并为可审阅的证据化报告，而不是单轮问答。",
  "界面内置样例数据与导出能力，评审无需准备环境就能直接体验完整工作流。",
  "交付物覆盖定位、亮点、风险、行动建议与演示脚本，正好贴合激励计划的提交材料诉求。",
];

export function buildDemoAnalysis(
  projectName: string,
  prompt: string,
  combinedText: string,
): AnalysisResponse {
  const density = Math.min(100, Math.max(72, Math.round(combinedText.length / 80)));
  const risk = Math.max(22, 100 - Math.round(combinedText.length / 140));
  const focusSentence =
    prompt.split("\n").find((line) => line.trim().length > 0) ??
    "面向长上下文资料的分析与汇报生成";

  return {
    mode: "demo",
    generatedAt: new Date().toISOString(),
    projectName,
    projectPitch: `${projectName} 是一个面向百万级上下文资料的证据化分析工作台，帮助用户把海量文本快速转成可提交、可演示、可追溯的项目报告。`,
    executiveSummary: `${projectName} 通过把多源资料整合为结构化洞察、引用证据和演示脚本，让“长上下文”不再停留在模型参数层面，而是变成肉眼可见的产品能力。当前分析聚焦于：${focusSentence.replace(/^1\.\s*/, "")}。`,
    keyFindings: seedFindings,
    opportunityScore: density,
    riskScore: risk,
    actionItems: [
      "补充真实 MiMo API Key 后，录制一次从上传资料到导出报告的完整演示视频。",
      "准备 3 份更长、更杂的真实样本资料，突出跨文档综合能力。",
      "在 README 和提交文案里明确说明长上下文如何降低人工筛读成本。",
    ],
    submissionChecklist: [
      "项目名称与一句话定位",
      "产品截图或录屏",
      "演示账号 / 示例数据",
      "接入的底层模型说明",
      "长上下文价值与典型使用流程",
      "关键输出样例与证明材料",
    ],
    recommendedDemoFlow: [
      "先打开样例数据，让评审立即看到项目问题域和资料规模。",
      "点击 Analyze 生成结构化报告，展示摘要、评分和行动建议。",
      "切到 Evidence 面板，说明每个结论都能回溯到原始资料。",
      "导出 Markdown 报告，强调结果可以直接变成参赛材料或内部汇报。",
    ],
    sections: [
      {
        heading: "项目定位",
        body: `${projectName} 不是普通聊天机器人，而是把大量项目资料加工为“可提交成果物”的 AI 应用。它尤其适合需要综述、抽取、归纳与证据回溯的长上下文任务。`,
      },
      {
        heading: "为什么适合激励计划",
        body: "该项目把百万 token 的能力落在了用户能直接感知的流程里：多文档输入、结构化总结、证据引用、导出交付和演示脚本生成。相比单纯问答，这种形态更容易被评审理解其价值。",
      },
      {
        heading: "差异化亮点",
        body: "产品同时兼顾体验与可验证性。前者体现在开箱即用的样例数据、流畅的界面与清晰的信息架构；后者体现在每项关键结论都有出处、有推荐动作、有可复用文案。",
      },
      {
        heading: "下一步增强",
        body: "可以继续加入文件上传解析、流式输出、历史会话、评估指标面板，以及针对比赛场景的专用模板，让系统从展示级应用进一步进化为稳定生产工具。",
      },
    ],
    evidence: [
      {
        id: "ev-1",
        title: "证据化分析是核心卖点",
        quote:
          "Its core value is not just answering questions, but producing evidence-linked analysis that can be reviewed by judges or stakeholders.",
        source: "Orbit Launch Memo",
        relevance: "直接支撑项目定位：这是一个面向评审与汇报场景的结果型工具。",
      },
      {
        id: "ev-2",
        title: "评审更看重完整工作流",
        quote:
          "A strong submission should demonstrate a real user workflow, not a toy prompt box.",
        source: "Evaluation Signals",
        relevance: "说明我们需要交付可运行产品，而不是单页 prompt demo。",
      },
      {
        id: "ev-3",
        title: "长上下文价值需要被可视化",
        quote:
          "The ability to switch between quick summary and grounded evidence is essential for trust and for making the model's long-context capability obvious.",
        source: "Demo Scenario",
        relevance: "支撑产品内 Evidence 面板与导出报告的设计必要性。",
      },
    ],
  };
}
