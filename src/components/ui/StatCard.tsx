import { ReactNode } from "react";

export function StatCard({
  title,
  value,
  sub,
  icon,
}: {
  title: string;
  value: ReactNode;
  sub?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-300/80 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-slate-500">{title}</div>
          <div className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">{value}</div>
          {sub ? <div className="mt-1 text-sm text-slate-600">{sub}</div> : null}
        </div>
        {icon ? (
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-indigo-900 shadow-sm">
            {icon}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function MiniBar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = max <= 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div className="flex items-center gap-3">
      <div className="w-24 text-xs font-semibold text-slate-700">{label}</div>
      <div className="flex-1 rounded-full border border-slate-300 bg-slate-50">
        <div
          className="h-3 rounded-full bg-indigo-200"
          style={{ width: `${pct}%` }}
          aria-label={`${label} ${value}`}
        />
      </div>
      <div className="w-10 text-right text-xs font-semibold text-slate-700">{value}</div>
    </div>
  );
}
