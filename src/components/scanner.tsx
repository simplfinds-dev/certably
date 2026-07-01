"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, AlertCircle } from "lucide-react";
import type { ScanResult } from "@/lib/types";
import { ScanResults } from "./scan-results";

const LOADING_STEPS = [
  "Launching a real browser…",
  "Loading the page like a visitor would…",
  "Running WCAG 2.2 checks with axe-core…",
  "Scoring and writing plain-English fixes…",
];

export function Scanner() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runScan(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim() || loading) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setStep(0);

    const stepTimer = setInterval(
      () => setStep((s) => Math.min(s + 1, LOADING_STEPS.length - 1)),
      1400,
    );

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
      } else {
        setResult(data as ScanResult);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      clearInterval(stepTimer);
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <form
        onSubmit={runScan}
        className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-muted)]" />
          <input
            type="text"
            inputMode="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="yourstore.com"
            aria-label="Website URL to scan"
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] py-3.5 pl-12 pr-4 text-[var(--color-fg)] outline-none transition-colors placeholder:text-[var(--color-muted)] focus:border-brand-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 font-semibold text-[#04140d] transition-colors hover:bg-brand-400 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" /> Scanning
            </>
          ) : (
            "Scan for free"
          )}
        </button>
      </form>

      <p className="mt-3 text-center text-sm text-[var(--color-muted)]">
        No signup. Real WCAG 2.2 audit in ~15 seconds.
      </p>

      <div className="mt-10">
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-xl space-y-3"
            >
              {LOADING_STEPS.map((label, i) => (
                <div
                  key={label}
                  className={`flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-4 transition-opacity ${
                    i <= step ? "opacity-100" : "opacity-40"
                  }`}
                >
                  {i < step ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-[10px] text-[#04140d]">
                      ✓
                    </span>
                  ) : i === step ? (
                    <Loader2 className="h-5 w-5 animate-spin text-brand-400" />
                  ) : (
                    <span className="h-5 w-5 rounded-full border border-[var(--color-border)]" />
                  )}
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </motion.div>
          )}

          {error && !loading && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto flex max-w-xl items-center gap-3 rounded-xl border border-critical/30 bg-[rgba(244,63,94,0.08)] p-4 text-sm"
              style={{ borderColor: "rgba(244,63,94,0.3)" }}
            >
              <AlertCircle className="h-5 w-5 text-critical" />
              <span>{error}</span>
            </motion.div>
          )}

          {result && !loading && (
            <motion.div key="result">
              <ScanResults result={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
