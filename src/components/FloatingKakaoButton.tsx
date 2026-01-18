"use client";

import { site } from "@/config/site";

export default function FloatingKakaoButton() {
  return (
    <a
      href={site.kakaoChannelUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-[60] group"
      aria-label="카카오톡 문의"
    >
      <div className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-3 shadow-lg transition-transform group-hover:-translate-y-0.5">
        <span className="text-xl">💬</span>
        <span className="text-sm font-extrabold text-amber-900">카톡 문의</span>
      </div>
    </a>
  );
}
