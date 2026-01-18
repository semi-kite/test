import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";

const products = [
  {
    title: "스키 고글 72시간 렌트",
    desc: "눈부심/바람 차단 · 선명한 시야",
    img: "/img/product-goggles.svg",
  },
  {
    title: "방한 마스크 72시간 렌트",
    desc: "얼굴 보온 · 바람 차단",
    img: "/img/product-mask.svg",
  },
  {
    title: "방한 모자 72시간 렌트",
    desc: "머리/귀 보온",
    img: "/img/product-hat.svg",
  },
  {
    title: "방한 장갑 72시간 렌트",
    desc: "손 보온 · 방수/방풍",
    img: "/img/product-gloves.svg",
  },
];

const gifts = [
  { label: "라면 10봉지", img: "/img/gift-ramen.svg" },
  { label: "햇반 10봉지", img: "/img/gift-rice.svg" },
  { label: "핫팩 10개", img: "/img/gift-hotpack.svg" },
  { label: "여행용 휴대용 파우치(세면도구 포함)", img: "/img/gift-pouch.svg" },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <Card>
        <CardContent>
          {/* HERO */}
          <div className="relative -mx-6 -mt-6 h-[420px] overflow-hidden rounded-t-3xl border-b border-slate-200 bg-slate-50">
            <Image src="/img/hero-ski.svg" alt="스키 렌탈 배경" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />

            <div className="absolute bottom-7 left-6 right-6">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/15 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
                ❄️ 전 상품 72시간 · ₩20,000 · 사은품(택 1)
              </div>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                {site.name}
              </h1>

              <p className="mt-2 max-w-2xl text-sm text-white/90 md:text-base">
                필요한 장비만 가볍게! <b>72시간 렌탈</b>로 편하게 이용하세요.
              </p>

              {/* Mobile: vertical stack / Desktop: row */}
              <div className="mt-5 flex flex-col gap-2 md:flex-row md:items-center">
                <a href={site.kakaoChannelUrl} target="_blank" rel="noreferrer" className="w-full md:w-auto">
                  <Button variant="pastel" className="w-full px-5 py-3 text-base md:w-auto">
                    카카오톡 문의
                  </Button>
                </a>

                <Link href="/qna" className="w-full md:w-auto">
                  <Button variant="outline" className="w-full px-5 py-3 text-base md:w-auto">
                    Q&A 남기기
                  </Button>
                </Link>

                <Link href="/location" className="w-full md:w-auto">
                  <Button variant="outline" className="w-full px-5 py-3 text-base md:w-auto">
                    위치/연락처
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* PRODUCTS */}
          <section className="mt-7">
            <div className="rounded-3xl border border-slate-300 bg-white p-6 shadow-sm">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <div className="text-xl font-extrabold text-slate-900">상품 (72시간 렌탈)</div>
                  <div className="mt-1 text-sm text-slate-600">
                    <b>전 상품 동일 가격</b> — 1개당 <b>₩20,000</b>
                  </div>
                </div>
                <span className="rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-extrabold text-indigo-900 shadow-sm">
                  ₩20,000 / 72H
                </span>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {products.map((p) => (
                  <div
                    key={p.title}
                    className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition hover:shadow-md"
                  >
                    <div className="relative h-44 w-full border-b border-slate-200 bg-slate-50">
                      <Image src={p.img} alt={p.title} fill className="object-cover" />
                      <div className="absolute left-4 top-4 rounded-2xl border border-indigo-200 bg-indigo-50/90 px-3 py-1 text-xs font-extrabold text-indigo-900 shadow-sm">
                        72H · ₩20,000
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="text-lg font-extrabold text-slate-900">{p.title}</div>
                      <div className="mt-1 text-sm text-slate-600">{p.desc}</div>

                      <div className="mt-4 rounded-2xl border border-pink-200 bg-pink-50 p-4 text-sm text-pink-900">
                        🎁 사은품 포함 (아래에서 <b>택 1</b>)
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-300 bg-slate-50 p-5">
                <div className="text-sm font-bold text-slate-900">운영 안내</div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  <li>2시간/1일 렌트는 없고, <b>72시간(3일) 렌탈만 운영</b>합니다.</li>
                  <li>렌탈은 문의/상담을 통해 진행됩니다. (카카오톡 문의 추천)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* GIFTS */}
          <section className="mt-8">
            <div className="rounded-3xl border border-slate-300 bg-white p-6 shadow-sm">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <div className="text-xl font-extrabold text-slate-900">사은품 (택 1)</div>
                  <div className="mt-1 text-sm text-slate-600">모든 상품 렌탈 고객에게 제공됩니다.</div>
                </div>
                <span className="rounded-2xl border border-pink-200 bg-pink-50 px-4 py-2 text-sm font-extrabold text-pink-900 shadow-sm">
                  FREE GIFT
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {gifts.map((g) => (
                  <div
                    key={g.label}
                    className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-white p-4 shadow-sm transition hover:shadow-md"
                  >
                    <div className="relative h-20 w-28 overflow-hidden rounded-xl border border-slate-300 bg-slate-50">
                      <Image src={g.img} alt={g.label} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-base font-extrabold text-slate-900">{g.label}</div>
                      <div className="mt-1 text-xs text-slate-600">렌탈 고객 사은품(택 1)</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-300 bg-slate-50 p-5">
                <div className="text-sm font-bold text-slate-900">문의하기</div>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-700">
                  <span className="rounded-2xl border border-slate-300 bg-white px-3 py-2 shadow-sm">
                    {site.phone}
                  </span>
                  <span className="rounded-2xl border border-slate-300 bg-white px-3 py-2 shadow-sm">
                    {site.openHours}
                  </span>
                  <a href={site.kakaoChannelUrl} target="_blank" rel="noreferrer" className="ml-auto">
                    <Button variant="pastel">카카오톡 문의</Button>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} PUNTO VEINTE</div>
        </CardContent>
      </Card>
    </div>
  );
}
