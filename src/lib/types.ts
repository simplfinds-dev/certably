// Shared types for the Certably accessibility scanner.

export type Impact = "critical" | "serious" | "moderate" | "minor";

export interface IssueNode {
  /** A human-readable CSS-ish selector pointing at the offending element. */
  target: string;
  /** The failure summary axe produced for this specific node. */
  failureSummary: string;
  /** A truncated snippet of the offending HTML. */
  html: string;
}

export interface Issue {
  /** axe rule id, e.g. "image-alt". */
  id: string;
  impact: Impact;
  /** Short description of the rule. */
  help: string;
  /** Longer description of what the rule checks. */
  description: string;
  /** Link to the detailed remediation docs. */
  helpUrl: string;
  /** WCAG / best-practice tags, e.g. ["wcag2a", "wcag111"]. */
  tags: string[];
  /** The individual elements that violated the rule. */
  nodes: IssueNode[];
  /** Plain-English guidance on how to fix it (Certably-authored). */
  fix: string;
}

export interface ScanResult {
  url: string;
  scannedAt: string;
  /** 0-100 compliance score. Higher is better. */
  score: number;
  /** Letter grade derived from the score. */
  grade: "A" | "B" | "C" | "D" | "F";
  /** Count of passing axe checks. */
  passes: number;
  /** Total number of distinct violations. */
  totalIssues: number;
  counts: Record<Impact, number>;
  issues: Issue[];
  /** Duration of the scan in milliseconds. */
  durationMs: number;
}

export interface ScanError {
  error: string;
}
