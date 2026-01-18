import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 mt-12">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-slate-600">
        <div className="flex flex-col gap-2">
          <div className="font-semibold text-slate-900">{site.name}</div>
          <div>운영시간: {site.openHours}</div>
          <div>전화: {site.phone}</div>
          <div>주소: {site.address}</div>

          <div className="mt-2 flex flex-wrap gap-2">
            <a
              href={site.naverMapUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50 shadow-sm tap-scale"
            >
              지도보기
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50 shadow-sm tap-scale"
            >
              인스타그램
            </a>
          </div>

          <div className="text-xs text-slate-500 mt-4">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
