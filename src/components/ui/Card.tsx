import { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-300/80 bg-white shadow-[0_6px_20px_rgba(15,23,42,0.06)]">
      {children}
    </div>
  );
}

export function CardHeader({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="px-6 pt-6 pb-4">
      <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{title}</h2>
      {desc ? <p className="mt-2 text-slate-600">{desc}</p> : null}
    </div>
  );
}

export function CardContent({ children }: { children: ReactNode }) {
  return <div className="px-6 pb-6">{children}</div>;
}

export function SoftCard({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-300/70 bg-slate-50 shadow-sm">
      {children}
    </div>
  );
}
