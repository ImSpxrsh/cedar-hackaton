export default function Footer() {
  return (
    <footer className="border-t border-border px-5 py-7">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left">
        <span className="font-sora text-[15px] font-semibold text-teal">
          Reflect
        </span>
        <span className="text-[13px] text-text-muted">
          Cedar Hill Hackathon 2026
        </span>
        <span className="text-[13px] italic text-text-muted">
          Built to address the root.
        </span>
      </div>
    </footer>
  );
}
