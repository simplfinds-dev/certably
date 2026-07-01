"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

interface ScoreGaugeProps {
  score: number;
  grade: string;
  size?: number;
}

function colorForScore(score: number): string {
  if (score >= 90) return "var(--color-brand-500)";
  if (score >= 70) return "var(--color-moderate)";
  if (score >= 50) return "var(--color-serious)";
  return "var(--color-critical)";
}

export function ScoreGauge({ score, grade, size = 200 }: ScoreGaugeProps) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const stroke = colorForScore(score);

  const progress = useMotionValue(0);
  const dashOffset = useTransform(
    progress,
    (p) => circumference - (p / 100) * circumference,
  );
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(progress, score, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [score, progress]);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth={12}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span
          className="text-5xl font-bold tabular-nums"
          style={{ color: stroke }}
        >
          {display}
        </span>
        <span className="text-xs uppercase tracking-widest text-[var(--color-muted)]">
          Grade {grade}
        </span>
      </div>
    </div>
  );
}
