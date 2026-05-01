export const sampleDocs = [
  {
    id: "doc-1",
    title: "Orbit Launch Memo",
    source: "Internal memo / simulated",
    content: `MiMo Orbit Lab is a long-context AI workspace designed for competition submissions and enterprise knowledge review.
The product ingests large volumes of research notes, requirement documents, user interviews, meeting transcripts, and strategy materials.
Its core value is not just answering questions, but producing evidence-linked analysis that can be reviewed by judges or stakeholders.
Users need a reliable way to convert giant text collections into concise project positioning, demo scripts, risk summaries, and submission materials.
The target showcase for the Xiaomi MiMo Orbit campaign is a system that makes million-token style workflows tangible through chunk-aware synthesis, citation extraction, and polished reporting.`,
  },
  {
    id: "doc-2",
    title: "Evaluation Signals",
    source: "Planning note / simulated",
    content: `A strong submission should demonstrate a real user workflow, not a toy prompt box.
Judges typically respond well to projects with measurable output quality, clear interaction design, and visible product thinking.
High-value deliverables include executive summaries, structured findings, risk/opportunity assessments, and exportable evidence packs.
The project should be able to explain why long context matters: combining multiple documents, preserving source grounding, and reducing manual review time.
To stand out, the interface should feel production-ready and include sample data so reviewers can experience the value immediately.`,
  },
  {
    id: "doc-3",
    title: "Demo Scenario",
    source: "Scenario brief / simulated",
    content: `The presenter uploads product specs, community feedback, market research, and roadmap notes into a single workspace.
The AI then generates a competition-ready report with a one-sentence pitch, core differentiators, deployment path, evidence snippets, and a step-by-step live demo outline.
During the demo, the presenter asks follow-up questions about risks, monetization, and strategic fit, while the system references the source material.
The ability to switch between quick summary and grounded evidence is essential for trust and for making the model's long-context capability obvious.`,
  },
];

export const defaultPrompt = `请基于这些资料，生成适合“小米百万 token 激励计划”提交的项目分析报告。重点输出：
1. 一句话项目定位
2. 为什么这个项目体现长上下文能力
3. 可演示的核心流程
4. 申请材料里可以直接复用的亮点
5. 主要风险与下一步优化建议`;
