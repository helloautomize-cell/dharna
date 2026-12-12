import { Icon } from "./Icon";

export function Placeholder({
  need, spec, className = "", children,
}: { need: string; spec: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`ph ${className}`} role="img" aria-label={`Image placeholder: ${need}`} data-placeholder={need}>
      {children}
      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-dashed border-teal-700/40 bg-white/85 p-3 text-left backdrop-blur">
        <p className="flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-teal-800">
          <Icon name="sparkle" size={14} duo="none" /> Image needed
        </p>
        <p className="mt-1 text-[0.88rem] font-semibold leading-snug text-ink">{need}</p>
        <p className="mt-0.5 text-[0.78rem] leading-snug text-ink-2">{spec}</p>
      </div>
    </div>
  );
}
