"use client";

import { useState } from "react";

import { defaultPrompt, sampleDocs } from "@/lib/sample-docs";
import { AnalysisResponse } from "@/types/analysis";

type Material = {
  id: string;
  title: string;
  source: string;
  content: string;
};

const initialProjectName = "MiMo Orbit Lab";

function buildMarkdown(report: AnalysisResponse) {
  const lines = [
    `# ${report.projectName}`,
    "",
    `生成模式：${report.mode === "live" ? "Live API" : "Demo Fallback"}`,
    `生成时间：${new Date(report.generatedAt).toLocaleString("zh-CN")}`,
    "",
    "## 一句话定位",
    report.projectPitch,
    "",
    "## 执行摘要",
    report.executiveSummary,
    "",
    "## 关键发现",
    ...report.keyFindings.map((item) => `- ${item}`),
    "",
    `## 机会评分：${report.opportunityScore}/100`,
    `## 风险评分：${report.riskScore}/100`,
    "",
    "## 推荐行动",
    ...report.actionItems.map((item) => `- ${item}`),
    "",
    "## 提交检查清单",
    ...report.submissionChecklist.map((item) => `- ${item}`),
    "",
    "## 演示流程",
    ...report.recommendedDemoFlow.map((item, index) => `${index + 1}. ${item}`),
    "",
    "## 详细章节",
    ...report.sections.flatMap((section) => [`### ${section.heading}`, section.body, ""]),
    "## 证据摘录",
    ...report.evidence.flatMap((item) => [
      `### ${item.title}`,
      `来源：${item.source}`,
      `引用：${item.quote}`,
      `说明：${item.relevance}`,
      "",
    ]),
  ];

  return lines.join("\n");
}

export default function Home() {
  const [projectName, setProjectName] = useState(initialProjectName);
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [materials, setMaterials] = useState<Material[]>(sampleDocs);
  const [report, setReport] = useState<AnalysisResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function runAnalysis() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectName,
          prompt,
          materials,
        }),
      });

      if (!response.ok) {
        throw new Error("分析失败");
      }

      const data = (await response.json()) as AnalysisResponse;
      setReport(data);
    } catch (err) {
      console.error(err);
      setError("分析失败，请稍后重试。");
    } finally {
      setLoading(false);
    }
  }

  function updateMaterial(id: string, field: keyof Material, value: string) {
    setMaterials((current) =>
      current.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  }

  function addMaterial() {
    const nextIndex = materials.length + 1;
    setMaterials((current) => [
      ...current,
      {
        id: `doc-${Date.now()}`,
        title: `New Material ${nextIndex}`,
        source: "Manual input",
        content: "",
      },
    ]);
  }

  function loadSample() {
    setProjectName(initialProjectName);
    setPrompt(defaultPrompt);
    setMaterials(sampleDocs);
    setReport(null);
    setError("");
  }

  function exportMarkdown() {
    if (!report) {
      return;
    }

    const blob = new Blob([buildMarkdown(report)], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${report.projectName.replace(/\s+/g, "-").toLowerCase()}-report.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">MiMo Orbit Submission Builder</p>
          <h1>把长上下文资料，直接变成可以参赛提交的软件作品。</h1>
          <p className="lede">
            这是一个为“小米百万 token 激励计划”定制的全栈项目模板。它能整合多份长文本资料，
            生成结构化洞察、证据摘录、演示脚本和可导出的报名材料。
          </p>
          <div className="hero-actions">
            <button className="primaryButton" onClick={runAnalysis} disabled={loading}>
              {loading ? "Analyzing..." : "Analyze Project"}
            </button>
            <button className="secondaryButton" onClick={loadSample}>
              Reload Sample
            </button>
          </div>
          <div className="hero-note">
            <span>无 Key 时自动走 Demo 模式</span>
            <span>有 MiMo/OpenAI 兼容 Key 时可直连真实模型</span>
          </div>
        </div>
        <div className="hero-card">
          <div className="metricCard">
            <p>Application Fit</p>
            <strong>{report?.opportunityScore ?? 88}</strong>
            <span>长上下文能力可被直观看见</span>
          </div>
          <div className="metricCard">
            <p>Evidence Blocks</p>
            <strong>{report?.evidence.length ?? 3}</strong>
            <span>每个核心结论都可追溯来源</span>
          </div>
          <div className="metricCard">
            <p>Submission Assets</p>
            <strong>{report?.submissionChecklist.length ?? 6}</strong>
            <span>定位、亮点、流程与证明材料一体化输出</span>
          </div>
        </div>
      </section>

      <section className="workspace">
        <div className="panel inputPanel">
          <div className="panelHeader">
            <div>
              <p className="panelEyebrow">Project Setup</p>
              <h2>项目输入区</h2>
            </div>
            <button className="ghostButton" onClick={addMaterial}>
              Add Material
            </button>
          </div>

          <label className="field">
            <span>项目名称</span>
            <input
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="输入你的项目名"
            />
          </label>

          <label className="field">
            <span>分析指令</span>
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              rows={8}
            />
          </label>

          <div className="materials">
            {materials.map((item, index) => (
              <article className="materialCard" key={item.id}>
                <div className="materialHeader">
                  <strong>Material {index + 1}</strong>
                  <span>{item.source}</span>
                </div>
                <input
                  value={item.title}
                  onChange={(event) =>
                    updateMaterial(item.id, "title", event.target.value)
                  }
                  placeholder="文档标题"
                />
                <input
                  value={item.source}
                  onChange={(event) =>
                    updateMaterial(item.id, "source", event.target.value)
                  }
                  placeholder="来源"
                />
                <textarea
                  value={item.content}
                  onChange={(event) =>
                    updateMaterial(item.id, "content", event.target.value)
                  }
                  rows={7}
                  placeholder="贴入长文本资料"
                />
              </article>
            ))}
          </div>

          {error ? <p className="errorText">{error}</p> : null}
        </div>

        <div className="panel outputPanel">
          <div className="panelHeader">
            <div>
              <p className="panelEyebrow">Analysis Output</p>
              <h2>结果输出区</h2>
            </div>
            <button
              className="ghostButton"
              onClick={exportMarkdown}
              disabled={!report}
            >
              Export Markdown
            </button>
          </div>

          {report ? (
            <div className="report">
              <div className="reportBanner">
                <div>
                  <p className="panelEyebrow">Pitch</p>
                  <h3>{report.projectPitch}</h3>
                </div>
                <div className="modeBadge">
                  {report.mode === "live" ? "LIVE MODEL" : "DEMO MODE"}
                </div>
              </div>

              <div className="scoreGrid">
                <div className="scoreCard">
                  <span>机会评分</span>
                  <strong>{report.opportunityScore}</strong>
                </div>
                <div className="scoreCard">
                  <span>风险评分</span>
                  <strong>{report.riskScore}</strong>
                </div>
              </div>

              <section className="reportSection">
                <h3>执行摘要</h3>
                <p>{report.executiveSummary}</p>
              </section>

              <section className="reportSection">
                <h3>关键发现</h3>
                <ul>
                  {report.keyFindings.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="reportSection">
                <h3>推荐行动</h3>
                <ul>
                  {report.actionItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="reportSection">
                <h3>提交清单</h3>
                <ul>
                  {report.submissionChecklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="reportSection">
                <h3>演示流程</h3>
                <ol>
                  {report.recommendedDemoFlow.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>

              <section className="reportSection">
                <h3>详细章节</h3>
                <div className="sectionGrid">
                  {report.sections.map((section) => (
                    <article className="narrativeCard" key={section.heading}>
                      <h4>{section.heading}</h4>
                      <p>{section.body}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section className="reportSection">
                <h3>Evidence</h3>
                <div className="evidenceList">
                  {report.evidence.map((item) => (
                    <article className="evidenceCard" key={item.id}>
                      <div className="evidenceMeta">
                        <strong>{item.title}</strong>
                        <span>{item.source}</span>
                      </div>
                      <blockquote>{item.quote}</blockquote>
                      <p>{item.relevance}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="emptyState">
              <h3>先跑一次分析</h3>
              <p>
                你可以直接使用内置样例，或者把自己的项目文档、需求、访谈、路线图贴进左侧，
                然后生成一份可以用来参赛和演示的完整分析报告。
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
