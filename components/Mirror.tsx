"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ReflectAnalysis } from "@/lib/types";
import { SOFT_EASE } from "@/lib/motion";
import ResultPanel from "./ResultPanel";

type Status = "idle" | "loading" | "done" | "error";

const MIN_THINK_MS = 900; // make "thinking" feel deliberate, never instant
const SLOW_MS = 8000; // after this, reassure rather than worry the user

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Mirror() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [slow, setSlow] = useState(false);
  const [result, setResult] = useState<ReflectAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const slowTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-focus on desktop only — never on touch, so we don't pop a keyboard.
  useEffect(() => {
    const isTouch =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (!isTouch) {
      textareaRef.current?.focus();
    }
  }, []);

  const analyze = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed || status === "loading") return;

    setStatus("loading");
    setSlow(false);
    setErrorMsg("");
    if (slowTimer.current) clearTimeout(slowTimer.current);
    slowTimer.current = setTimeout(() => setSlow(true), SLOW_MS);

    const started = Date.now();
    try {
      const res = await fetch("/api/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      const data = (await res.json()) as ReflectAnalysis & { error?: string };

      // Hold for a beat so the reflection doesn't snap in instantly.
      const elapsed = Date.now() - started;
      if (elapsed < MIN_THINK_MS) await sleep(MIN_THINK_MS - elapsed);

      if (data?.error === "missing_key") {
        setStatus("error");
        setErrorMsg(
          "The analysis key isn't configured yet. Add ANTHROPIC_API_KEY to run the Mirror."
        );
        return;
      }

      setResult(data);
      setStatus("done");
    } catch {
      const elapsed = Date.now() - started;
      if (elapsed < MIN_THINK_MS) await sleep(MIN_THINK_MS - elapsed);
      setStatus("error");
      setErrorMsg("Something interrupted the analysis. Try once more.");
    } finally {
      if (slowTimer.current) clearTimeout(slowTimer.current);
      setSlow(false);
    }
  }, [text, status]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      void analyze();
    }
  };

  const loading = status === "loading";

  return (
    <section id="mirror" className="px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-mirror">
        <div
          className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-10"
          style={{
            // A faint light source along the top edge, as if lit from above.
            boxShadow: "inset 0 1px 0 0 rgba(78, 205, 196, 0.06)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(78,205,196,0.35), transparent)",
            }}
          />

          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
            The Mirror
          </p>

          <div className="relative mt-4">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={onKeyDown}
              maxLength={2000}
              placeholder="Write what you're about to send or post..."
              aria-label="The text you're about to post"
              className="min-h-[100px] w-full resize-y rounded-xl border border-border bg-surface-2 px-4 py-3.5 pb-9 text-[16px] leading-relaxed text-text-primary placeholder:text-text-muted transition-[border-color,box-shadow] duration-300 ease-soft focus:border-teal/40 focus:outline-none focus:ring-0 sm:min-h-[120px]"
              style={{ caretColor: "#4ECDC4" }}
              onFocus={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 0 0 4px rgba(78,205,196,0.06)")
              }
              onBlur={(e) => (e.currentTarget.style.boxShadow = "none")}
            />
            <span className="pointer-events-none absolute bottom-3 right-3 font-mono text-[11px] tabular-nums text-text-muted">
              {text.length}/2000
            </span>
          </div>

          <button
            onClick={() => void analyze()}
            disabled={loading || !text.trim()}
            className="group mt-4 flex h-[52px] w-full items-center justify-center rounded-xl font-sora text-[15px] font-semibold transition-[transform,background-color,opacity] duration-200 ease-soft disabled:cursor-not-allowed"
            style={{
              backgroundColor: loading ? "#1A1A1F" : "#4ECDC4",
              color: loading ? "#F7B731" : "#0D0D0F",
              opacity: !loading && !text.trim() ? 0.45 : 1,
              boxShadow: loading ? "inset 0 0 0 1px #2A2A32" : "none",
            }}
          >
            {loading ? (
              <span className="animate-pulse-soft">
                {slow ? "Taking a moment..." : "Reflecting..."}
              </span>
            ) : (
              "Reflect"
            )}
          </button>

          <p className="mt-2.5 text-center text-[12px] text-text-muted">
            or press{" "}
            <kbd className="font-mono text-text-secondary">⌘↵</kbd>
          </p>

          {/* Error state — quiet, never alarming */}
          <AnimatePresence>
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: SOFT_EASE }}
                className="mt-5 rounded-lg border border-border bg-surface-2 px-4 py-3 text-[13px] text-text-secondary"
              >
                {errorMsg}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Result */}
          <AnimatePresence mode="wait">
            {status === "done" && result && (
              <ResultPanel key="result" data={result} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
