import { Keyboard, ScanSearch, Compass } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    icon: Keyboard,
    title: "You type",
    body: "What you're about to post.",
  },
  {
    n: "02",
    icon: ScanSearch,
    title: "Reflect analyzes",
    body: "The emotional root cause, not just the words.",
  },
  {
    n: "03",
    icon: Compass,
    title: "You decide",
    body: "With full context about yourself and the impact.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="font-sora text-[28px] font-semibold tracking-[-0.01em] text-text-primary sm:text-[34px]">
            How it works
          </h2>
        </Reveal>

        <div className="relative mt-10 grid gap-8 sm:grid-cols-3 sm:gap-4">
          {/* Thin connecting line behind the steps (desktop only) */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[18px] hidden h-px bg-border sm:block"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.n} delay={i * 0.1}>
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-teal">
                      <Icon size={17} strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-[12px] text-text-muted">
                      {step.n}
                    </span>
                  </div>
                  <h3 className="mt-4 font-sora text-[18px] font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-text-secondary">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
