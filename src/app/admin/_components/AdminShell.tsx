import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function AdminShell({
  title,
  desc,
  active,
  children,
}: {
  title: string;
  desc?: string;
  active: "dashboard" | "reservations" | "qna";
  children: React.ReactNode;
}) {
  const item = (href: string, label: string, key: typeof active) => {
    const on = active === key;
    return (
      <Link
        href={href}
        className={`rounded-xl border px-4 py-2 text-sm font-semibold shadow-sm tap-scale
        ${on ? "border-indigo-200 bg-indigo-50 text-indigo-900" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{title}</h1>
          {desc ? <p className="mt-2 text-slate-600">{desc}</p> : null}
        </div>

        <div className="flex gap-2">
          <a href="/admin/logout">
            <Button variant="outline">로그아웃</Button>
          </a>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {item("/admin", "대시보드", "dashboard")}
        {item("/admin/reservations", "예약 관리", "reservations")}
        {item("/admin/qna", "Q&A 관리", "qna")}
      </div>

      {children}
    </div>
  );
}