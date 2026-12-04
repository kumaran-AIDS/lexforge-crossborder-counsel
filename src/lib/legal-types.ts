export type ComparisonResult = {
  summary: string;
  rows: { aspect: string; india: string; usa: string; uk: string }[];
  citations: string[];
};
export type AnalysisResult = {
  summary: string;
  overall_risk: "low" | "medium" | "high";
  clauses: { title: string; excerpt: string; risk: "low" | "medium" | "high"; note: string }[];
  conflicts: { issue: string; jurisdiction: string; recommendation: string }[];
};
export type ComplianceResult = {
  score: number;
  summary: string;
  items: {
    requirement: string;
    jurisdiction: string;
    status: "met" | "partial" | "gap";
    risk: "low" | "medium" | "high";
    action: string;
    citation: string;
  }[];
};
export type ResearchResult = {
  results: {
    title: string;
    type: "Act" | "Regulation" | "Judgment" | "Provision";
    jurisdiction: string;
    citation: string;
    year: string;
    summary: string;
  }[];
};
export const KIND_LABELS: Record<string, string> = {
  research: "Research",
  comparison: "Comparison",
  document: "Document",
  compliance: "Compliance",
};
