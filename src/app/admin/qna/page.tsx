import Link from "next/link";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import { deleteQnaPost } from "./serverActions";
import AdminShell from "../_components/AdminShell";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export const dynamic = "force-dynamic";

export default async function AdminQnaPage() {
  if (!isAdmin()) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">관리자만 접근 가능</h2>
        <Link href="/admin/login" className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-semibold shadow-sm">
          로그인
        </Link>
      </div>
    );
  }

  const [posts, secretCount] = await Promise.all([
    prisma.qnaPost.findMany({ orderBy: { createdAt: "desc" }, take: 300 }),
    prisma.qnaPost.count({ where: { isSecret: true } }),
  ]);

  return (
    <AdminShell
      title="Q&A 관리"
      desc="게시글 삭제 등 운영 관리를 할 수 있어요."
      active="qna"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="전체 Q&A" value={posts.length} sub="조회 결과" icon="💬" />
        <StatCard title="비밀글" value={secretCount} sub="🔒 포함" icon="🔐" />
        <StatCard title="바로 이동" value={<Link href="/qna" className="underline">사용자 Q&A</Link>} sub="고객 화면" icon="🧭" />
      </div>

      <Card>
        <CardContent>
          <div className="pt-6">
            <div className="flex justify-end gap-2 pb-4">
              <Link href="/admin">
                <Button variant="outline">대시보드</Button>
              </Link>
              <Link href="/admin/reservations">
                <Button variant="outline">예약 관리</Button>
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-indigo-50">
                  <tr>
                    <th className="p-3 font-bold">제목</th>
                    <th className="p-3 font-bold">작성자</th>
                    <th className="p-3 font-bold">비밀</th>
                    <th className="p-3 font-bold">작성일</th>
                    <th className="p-3 font-bold">삭제</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((p) => (
                    <tr key={p.id} className="border-t border-slate-200 hover:bg-slate-50">
                      <td className="p-3">
                        <Link href={`/qna/${p.id}`} className="font-semibold hover:underline">
                          {p.isSecret ? "🔒 " : ""}{p.title}
                        </Link>
                      </td>
                      <td className="p-3">{p.name}</td>
                      <td className="p-3">{p.isSecret ? "🔒" : "-"}</td>
                      <td className="p-3">{new Date(p.createdAt).toLocaleString("ko-KR")}</td>
                      <td className="p-3">
                        <form action={deleteQnaPost}>
                          <input type="hidden" name="id" value={p.id} />
                          <button className="tap-scale inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-semibold border border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100 shadow-sm">
                            삭제
                          </button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>
    </AdminShell>
  );
}