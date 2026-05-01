export type EvidenceBlock = {
  id: string;
  title: string;
  quote: string;
  source: string;
  relevance: string;
};

export type ReportSection = {
  heading: string;
  body: string;
};

export type AnalysisResponse = {
  mode: "demo" | "live";
  generatedAt: string;
  projectName: string;
  projectPitch: string;
  executiveSummary: string;
  keyFindings: string[];
  opportunityScore: number;
  riskScore: number;
  actionItems: string[];
  submissionChecklist: string[];
  recommendedDemoFlow: string[];
  sections: ReportSection[];
  evidence: EvidenceBlock[];
};
