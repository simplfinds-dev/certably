"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Wrench,
  AlertOctagon,
  AlertTriangle,
  Info,
  Sparkles,
} from "lucide-react";
import type { Issue, Impact } from "@/lib/types";
import { cn } from "@/lib/utils";

const IMPACT_META: Record<
  Impact,
  { label: string; color: string; bg: string; Icon: typeof Info }
> = {
  critical: {
    label: "Critical",
    color: "var(--color-critical)",
    bg: "rgba(244,63,94,0.12)",
    Icon: AlertOctagon,
  },
  serious: {
    label: "Serious",
    color: "var(--color-serious)",
    bg: "rgba(251,146,60,0.12)",
    Icon: AlertTriangle,
  },
  moderate: {
    label: "Moderate",
    color: "var(--color-moderate)",
    bg: "rgba(250,204,21,0.12)",
    Icon: AlertTriangle,
  },
  minor: {
    label: "Minor",
    color: "var(--color-minor)",
    bg: "rgba(56,189,248,0.12)",
    Icon: Info,
  },
};

export function IssueCard({ issue }: { issue: Issue }) {
  const [open, setOpen] = useState(false);
  const meta = IMPACT_META[issue.impact];
  const wcagTags = issue.tags.filter((t) => t.startsWith("wcag")).slice(0, 3);

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-white/[0.02]"
      >
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{ background: meta.bg }}
        >
          <meta.Icon className="h-5 w-5" style={{ color: meta.color }} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
              style={{ background: meta.bg, color: meta.color }}
            >
              {meta.label}
            </span>
            <span className="truncate text-sm text-[var(--color-muted)]">
              {issue.id}
            </span>
          </div>
          <p className="mt-1 truncate font-medium text-[var(--color-fg)]">
            {issue.help}
          </p>
        </div>
        <span className="shrink-0 rounded-lg bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[var(--color-muted)]">
          {issue.nodes.length} element{issue.nodes.length === 1 ? "" : "s"}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-[var(--color-muted)] transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-[var(--color-border)] p-5">
              <p className="text-sm text-[var(--color-muted)]">
                {issue.description}
              </p>

              <div
                className="rounded-xl p-4"
                style={{ background: "rgba(16,185,129,0.08)" }}
              >
                <div className="mb-1.5 flex items-center gap-2 text-brand-400">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-sm font-semibold">How to fix it</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-fg)]/90">
                  {issue.fix}
                </p>
              </div>

              {issue.nodes.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[var(--color-fg)]">
                    <Wrench className="h-4 w-4 text-[var(--color-muted)]" />
                    Affected elements
                  </div>
                  <div className="space-y-2">
                    {issue.nodes.map((n, i) => (
                      <pre
                        key={i}
                        className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-xs text-brand-300"
                      >
                        <code>{n.html}</code>
                      </pre>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {wcagTags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-white/[0.04] px-2 py-1 text-[11px] font-medium uppercase text-[var(--color-muted)]"
                  >
                    {t}
                  </span>
                ))}
                <a
                  href={issue.helpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-brand-400 hover:text-brand-300"
                >
                  Full guidance <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
