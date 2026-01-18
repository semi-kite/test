import { Card, CardContent } from "@/components/ui/Card";
import { AdminShell } from "@/components/admin/AdminShell";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const qnaCount = await prisma.qnaPost.count();
  const recentQna = await prisma.qnaPost.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const pending = recentQna.filter((x) => !x.answer).length;

  return (
    <AdminShell title="관리자 대시보드" subtitle="Q&A 관리 중심으로 운영됩니다.">
      <div className="grid gap-4 md:grid-cols-3">
        <KpiCard title="Q&A 전체 글" value={`${qnaCount}건`} />
        <KpiCard title="답변 대기" value={`${pending}건`} />
        <KpiCard title="최근 10건" value={`${recentQna.length}건`} />
      </div>

      <Card>
        <CardContent>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-base font-extrabold text-slate-900">최근 Q&A</div>
              <div className="mt-1 text-sm text-slate-600">최근 접수된 문의를 확인하고 답변하세요.</div>
            </div>
            <Link href="/admin/qna">
              <Button variant="pastel">Q&A 관리</Button>
            </Link>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-300 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr className="text-left text-slate-700">
                  <th className="p-3 font-bold">제목</th>
                  <th className="p-3 font-bold">작성자</th>
                  <th className="p-3 font-bold">상태</th>
                  <th className="p-3 font-bold">작성일</th>
                </tr>
              </thead>
              <tbody>
                {recentQna.map((q) => (
                  <tr key={q.id} className="border-t border-slate-200">
                    <td className="p-3">{q.title}</td>
                    <td className="p-3">{q.name}</td>
                    <td className="p-3">
                      {q.answer ? (
                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                          답변완료
                        </span>
                      ) : (
                        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                          답변대기
                        </span>
                      )}
                    </td>
                    <td className="p-3">{new Date(q.createdAt).toLocaleDateString("ko-KR")}</td>
                  </tr>
                ))}
                {recentQna.length === 0 && (
                  <tr>
                    <td className="p-4 text-slate-600" colSpan={4}>
                      아직 등록된 Q&A가 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </AdminShell>
  );
}

function KpiCard({ title, value }: { title: string; value: string }) {
  return (
    <Card>
      <CardContent>
        <div className="text-sm font-semibold text-slate-600">{title}</div>
        <div className="mt-2 text-2xl font-extrabold text-slate-900">{value}</div>
      </CardContent>
    </Card>
  );
}
