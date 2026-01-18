import { site } from "@/config/site";

export default function BottomCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2 px-4 py-2">
        <a
          href={`tel:${site.phone}`}
          className="rounded-xl bg-slate-900 py-3 text-center text-white font-semibold shadow-sm tap-scale"
        >
          📞 전화하기
        </a>
        <a
          href={site.kakaoChannelUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-indigo-100 py-3 text-center font-semibold text-indigo-900 border border-indigo-200 shadow-sm tap-scale"
        >
          💬 카톡 문의
        </a>
      </div>
    </div>
  );
}
