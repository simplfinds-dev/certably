import "server-only";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import type { Impact, Issue, ScanResult } from "./types";
import { DEFAULT_FIX, FIX_GUIDANCE } from "./fix-guidance";

// Weight each severity so the score reflects real-world risk. Critical/serious
// issues (the ones that actually get sites sued) hurt the score the most.
const IMPACT_WEIGHT: Record<Impact, number> = {
  critical: 15,
  serious: 8,
  moderate: 3,
  minor: 1,
};

const IMPACT_ORDER: Impact[] = ["critical", "serious", "moderate", "minor"];

function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

function gradeFor(score: number): ScanResult["grade"] {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function truncate(value: string, max = 300): string {
  if (!value) return "";
  return value.length > max ? `${value.slice(0, max)}…` : value;
}

/**
 * Runs a real WCAG 2.x accessibility audit against a live URL using a headless
 * Chromium browser and the industry-standard axe-core rule engine.
 */
export async function scanUrl(rawUrl: string): Promise<ScanResult> {
  const url = normalizeUrl(rawUrl);
  const start = Date.now();

  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (compatible; CertablyBot/1.0; +https://certably.app/bot)",
      viewport: { width: 1280, height: 900 },
    });
    const page = await context.newPage();

    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30_000 });
    // Give client-rendered content a moment to settle.
    await page.waitForTimeout(1500);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
      .analyze();

    const counts: Record<Impact, number> = {
      critical: 0,
      serious: 0,
      moderate: 0,
      minor: 0,
    };

    const issues: Issue[] = results.violations.map((v) => {
      const impact = (v.impact ?? "minor") as Impact;
      counts[impact] = (counts[impact] ?? 0) + 1;
      return {
        id: v.id,
        impact,
        help: v.help,
        description: v.description,
        helpUrl: v.helpUrl,
        tags: v.tags,
        fix: FIX_GUIDANCE[v.id] ?? DEFAULT_FIX,
        nodes: v.nodes.slice(0, 8).map((n) => ({
          target: Array.isArray(n.target) ? n.target.join(" ") : String(n.target),
          failureSummary: n.failureSummary ?? "",
          html: truncate(n.html ?? ""),
        })),
      };
    });

    // Sort by severity so the worst problems surface first.
    issues.sort(
      (a, b) => IMPACT_ORDER.indexOf(a.impact) - IMPACT_ORDER.indexOf(b.impact),
    );

    // Score: start at 100 and subtract weighted penalties per violated node,
    // with diminishing impact so a very broken page still lands near 0 (not
    // negative). Capped so the number stays intuitive.
    const rawPenalty = results.violations.reduce((sum, v) => {
      const weight = IMPACT_WEIGHT[(v.impact ?? "minor") as Impact];
      // Count affected nodes but dampen so one rule can't tank everything.
      const nodeFactor = Math.min(v.nodes.length, 5);
      return sum + weight * (1 + (nodeFactor - 1) * 0.3);
    }, 0);

    const score = Math.max(0, Math.round(100 - Math.min(100, rawPenalty)));

    return {
      url,
      scannedAt: new Date().toISOString(),
      score,
      grade: gradeFor(score),
      passes: results.passes.length,
      totalIssues: issues.length,
      counts,
      issues,
      durationMs: Date.now() - start,
    };
  } finally {
    await browser.close();
  }
}
