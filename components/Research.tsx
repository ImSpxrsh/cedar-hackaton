import Reveal from "./Reveal";

export default function Research() {
  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="font-sora text-[28px] font-semibold tracking-[-0.01em] text-text-primary sm:text-[34px]">
            The research
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
          <Reveal>
            <p className="text-[16px] leading-relaxed text-text-secondary">
              Cyberbullying researchers have identified what&apos;s called the{" "}
              <span className="text-text-primary">
                online disinhibition effect
              </span>{" "}
              — the feeling of reduced accountability when you&apos;re behind a
              screen. Combined with the fact that perpetrators can&apos;t see the
              immediate emotional impact of their words, this creates an empathy
              deficit that makes harm feel costless. It isn&apos;t. Reflect is
              designed to close that gap before the post is made.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              className="rounded-2xl border border-border bg-surface p-6"
              style={{ borderLeft: "4px solid #F7B731" }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-amber">
                Key Finding
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
                When platforms reduced the reach and engagement of harmful posts
                rather than removing them, repeat behavior declined — because the
                social reward (reactions, attention) was removed. Reflect takes
                this further: addressing the reward-seeking before the post
                exists.
              </p>
              <p className="mt-4 text-[11px] leading-relaxed text-text-muted">
                Based on research from Nashville Institute adolescent studies and
                platform-level intervention analysis
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
