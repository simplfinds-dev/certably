"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import type { Impact, ScanResult } from "@/lib/types";
import { ScoreGauge } from "./score-gauge";
import { IssueCard } from "./issue-card";

const IMPACT_META: Record<Impact, { label: string; color: string }> = {
  critical: { label: "Critical", color: "var(--color-critical)" },
  serious: { label: "Serious", color: "var(--color-serious)" },
  moderate: { label: "Moderate", color: "var(--color-moderate)" },
  minor: { label: "Minor", color: "var(--color-minor)" },
};

function headline(score: number): string {
  if (score >= 90) return "Looking great — minor polish left.";
  if (score >= 70) return "Decent, but there's real legal risk to close.";
  if (score >= 50) return "This site has serious accessibility gaps.";
  return "High risk — this site is exposed to ADA complaints.";
}

export function ScanResults({ result }: { result: ScanResult }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto w-full max-w-4xl"
    >
      {/* Summary */}
      <div className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:items-center">
        <div className="flex justify-center">
          <ScoreGauge score={result.score} grade={result.grade} />
        </div>
        <div>
          <p className="text-sm text-[var(--color-muted)]">
            Results for{" "}
            <span className="font-medium text-[var(--color-fg)]">
              {result.url}
            </span>
          </p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight">
            {headline(result.score)}
          </h3>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(Object.keys(IMPACT_META) as Impact[]).map((k) => (
              <div
                key={k}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elev)] p-3"
              >
                <div
                  className="text-2xl font-bold tabular-nums"
                  style={{ color: IMPACT_META[k].color }}
                >
                  {result.counts[k]}
                </div>
                <div className="text-xs text-[var(--color-muted)]">
                  {IMPACT_META[k].label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--color-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-brand-500" />
              {result.passes} checks passed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              {result.totalIssues} issues to fix
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {(result.durationMs / 1000).toFixed(1)}s
            </span>
          </div>
        </div>
      </div>

      {/* Issue list */}
      <div className="mt-6">
        <div className="mb-3 flex items-baseline justify-between">
          <h4 className="text-lg font-semibold">Issues found</h4>
          <span className="text-sm text-[var(--color-muted)]">
            sorted by severity
          </span>
        </div>

        {result.issues.length === 0 ? (
          <div className="card p-8 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-brand-500" />
            <p className="mt-3 font-medium">No automated violations detected.</p>
            <p className="text-sm text-[var(--color-muted)]">
              Note: automated scans catch ~30–40% of WCAG issues. A manual review
              is recommended for full compliance.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {result.issues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        )}
      </div>

      {/* Upsell */}
      <div
        className="mt-6 rounded-2xl border border-brand-700/40 p-6 text-center"
        style={{ background: "rgba(16,185,129,0.06)" }}
      >
        <h4 className="text-lg font-semibold">
          Want Certably to fix these — and watch your site 24/7?
        </h4>
        <p className="mx-auto mt-1 max-w-xl text-sm text-[var(--color-muted)]">
          Get AI-generated code fixes, weekly monitoring with alerts, and a
          shareable compliance report your legal team will love.
        </p>
        <button className="mt-4 rounded-xl bg-brand-500 px-6 py-3 font-semibold text-[#04140d] transition-colors hover:bg-brand-400">
          Start protecting this site
        </button>
      </div>
    </motion.div>
  );
}
