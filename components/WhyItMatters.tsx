import Reveal from "./Reveal";

const stats = [
  {
    stat: "59%",
    label: "of teens have experienced or witnessed it",
  },
  {
    stat: "70%",
    label: "of cyberbullying perpetrators were also victims",
  },
  {
    stat: "#1 reason",
    label: "teens cyberbully: to feel powerful or in control",
  },
];

export default function WhyItMatters() {
  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="font-sora text-[28px] font-semibold tracking-[-0.01em] text-text-primary sm:text-[34px]">
            Why it matters
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.stat} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-[#2A2A32]">
                <p className="font-sora text-[34px] font-semibold leading-none text-teal">
                  {s.stat}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <blockquote
            className="mt-10 rounded-r-xl py-2 pl-6 pr-2"
            style={{ borderLeft: "3px solid #4ECDC4" }}
          >
            <p className="text-[17px] leading-relaxed text-text-secondary sm:text-[18px]">
              We&apos;ve all seen it happen. Someone posts something cruel.
              Everyone piles on. And later you find out the person who started it
              was going through something terrible at home. The post was never
              really about the target. It never is.
            </p>
            <footer className="mt-3 text-[13px] text-text-muted">
              — The thinking behind Reflect
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
