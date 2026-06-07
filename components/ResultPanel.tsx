"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReflectAnalysis, HarmLevel } from "@/lib/types";
import { rootCauseMap } from "@/lib/rootCauseMap";
import { SOFT_EASE } from "@/lib/motion";

const child = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: SOFT_EASE } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const PILLS: { key: HarmLevel; label: string; fill: string; text: string }[] = [
  { key: "safe", label: "Safe", fill: "#4ECDC4", text: "#0D0D0F" },
  { key: "caution", label: "Caution", fill: "#F7B731", text: "#0D0D0F" },
  { key: "harmful", label: "Harmful", fill: "#E05252", text: "#0D0D0F" },
];

export default function ResultPanel({ data }: { data: ReflectAnalysis }) {
  const cause = rootCauseMap[data.rootCause];
  const CauseIcon = cause.icon;
  const showRedirect = data.isCyberbullying;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mt-8"
    >
      {/* Section break: a hairline with a quiet label sitting on it */}
      <motion.div
        variants={child}
        className="relative mb-7 flex items-center"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-border" />
        <span className="px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
          Your Reflection
        </span>
        <span className="h-px flex-1 bg-border" />
      </motion.div>

      {/* Part A — Harm signal */}
      <motion.div
        variants={child}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-2">
          {PILLS.map((pill) => {
            const active = data.harmLevel === pill.key;
            return (
              <span
                key={pill.key}
                className="rounded-full px-3.5 py-1.5 font-mono text-[12px] tracking-wide transition-colors duration-300"
                style={
                  active
                    ? { backgroundColor: pill.fill, color: pill.text }
                    : {
                        backgroundColor: "#16161A",
                        color: "#4A4A55",
                        boxShadow: "inset 0 0 0 1px #1E1E24",
                      }
                }
              >
                {pill.label}
              </span>
            );
          })}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-2xl tabular-nums text-text-primary">
            {data.harmScore}
          </span>
          <span className="text-[11px] text-text-muted">concern score</span>
        </div>
      </motion.div>

      {/* Part B — Root cause: the most important card on the page */}
      <motion.div
        variants={child}
        className="mt-6 rounded-2xl border border-border bg-surface-2 p-6"
        style={{ borderLeft: "4px solid #A78BFA" }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
          What&apos;s actually happening
        </p>
        <div className="mt-3 flex items-start gap-3.5">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-lavender/10 text-lavender">
            <CauseIcon size={18} strokeWidth={1.75} />
          </span>
          <div>
            <h3 className="font-sora text-lg font-semibold text-text-primary">
              {cause.headline}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-text-secondary">
              {cause.copy}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Part C — The redirect (only when this would land as cyberbullying) */}
      {showRedirect && data.redirect && (
        <motion.div
          variants={child}
          className="mt-4 rounded-2xl border border-border bg-surface p-5"
          style={{ borderLeft: "4px solid #A78BFA" }}
        >
          <div className="flex items-center gap-2 text-lavender">
            <ArrowRight size={14} strokeWidth={2} />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
              Try this instead
            </span>
          </div>
          <p className="mt-2.5 text-[16px] font-medium leading-relaxed text-text-primary">
            {data.redirect}
          </p>
        </motion.div>
      )}

      {/* Part D — Impact preview */}
      {showRedirect && data.victimImpact && (
        <motion.div
          variants={child}
          className="mt-4 rounded-2xl border border-border p-5"
          style={{ backgroundColor: "rgba(224, 82, 82, 0.04)" }}
        >
          <p className="text-[11px] uppercase tracking-wide text-text-muted">
            If you send this, they&apos;ll likely feel:
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-text-secondary">
            {data.victimImpact}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
