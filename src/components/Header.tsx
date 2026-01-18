"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="rounded-2xl border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-extrabold text-indigo-900 shadow-sm">
            PUNTO VEINTE
          </span>
          <span className="font-extrabold tracking-tight text-lg text-slate-900">{site.name}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-2 md:flex">
          <Link href="/qna">
            <Button variant="outline" className="h-9 px-3">
              Q&A
            </Button>
          </Link>
          <Link href="/location">
            <Button variant="outline" className="h-9 px-3">
              위치/연락처
            </Button>
          </Link>
          <Link href="/admin">
            <Button variant="pastel" className="h-9 px-3">
              관리자
            </Button>
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          aria-label="menu"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-300 bg-white shadow-sm"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-5xl px-4 py-3 space-y-2">
            <Link href="/qna" onClick={() => setOpen(false)}>
              <div className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-sm">
                Q&A
              </div>
            </Link>
            <Link href="/location" onClick={() => setOpen(false)}>
              <div className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-sm">
                위치/연락처
              </div>
            </Link>
            <Link href="/admin" onClick={() => setOpen(false)}>
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-extrabold text-indigo-900 shadow-sm">
                관리자
              </div>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
