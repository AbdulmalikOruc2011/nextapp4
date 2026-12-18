import type { ReactNode } from "react";

type Tone = "orange" | "teal" | "slate";

const toneMap: Record<Tone, string> = {
  orange: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30",
  teal: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30",
  slate: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30",
};

export default function Badge({
  tone = "orange",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${toneMap[tone]}`}
    >
      {children}
    </span>
  );
}