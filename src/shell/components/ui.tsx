import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary";

export function Button({
  variant = "secondary",
  icon,
  children,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; icon?: IconName }) {
  const base =
    "inline-flex min-h-14 items-center justify-center gap-3 rounded-xl px-5 py-3 text-lg font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60";
  const styles =
    variant === "primary"
      ? "bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(251,146,60,0.5)] hover:bg-amber-400"
      : "border-2 border-amber-500/70 bg-slate-900 text-amber-100 hover:bg-slate-800 hover:border-amber-400";
  return (
    <button type="button" className={`${base} ${styles} ${className}`} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}

export type Tone = "good" | "warn" | "bad" | "info";

const TONE: Record<Tone, { box: string; icon: IconName; word: string }> = {
  good: { box: "border-green-600 bg-green-950/60 text-green-200", icon: "check", word: "OK" },
  warn: { box: "border-amber-600 bg-amber-950/60 text-amber-200", icon: "question", word: "Check" },
  bad: { box: "border-red-700 bg-red-950/60 text-red-200", icon: "alert", word: "Alert" },
  info: { box: "border-purple-600 bg-purple-950/60 text-purple-200", icon: "sparkle", word: "Info" },
};

/** Status never relies on colour alone: every badge has an icon and a word. */
export function StatusBadge({ tone, children }: { tone: Tone; children?: ReactNode }) {
  const t = TONE[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-0.5 text-lg font-bold ${t.box}`}>
      {children ?? t.word}
    </span>
  );
}

export function Callout({ tone, title, children }: { tone: Tone; title: string; children?: ReactNode }) {
  const t = TONE[tone];
  return (
    <div className={`flex gap-3 rounded-xl border-2 p-4 ${t.box}`}>
      <Icon name={t.icon} className="mt-0.5 h-7 w-7 shrink-0" />
      <div>
        <p className="font-bold">{title}</p>
        {children && <div className="mt-1">{children}</div>}
      </div>
    </div>
  );
}

export function Card({ title, children, className = "" }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border-2 border-slate-700 bg-slate-900/80 p-5 shadow-lg shadow-purple-900/20 sm:p-6 ${className}`}>
      {title && <h3 className="mb-4 text-2xl font-extrabold tracking-tight text-amber-200">{title}</h3>}
      {children}
    </section>
  );
}
