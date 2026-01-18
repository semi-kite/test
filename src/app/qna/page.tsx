import Link from "next/link";
import { prisma } from "@/lib/db";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export default async function QnaListPage() {
  const posts = await prisma.qnaPost.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <Card>
      <CardHeader title="Q&A" desc="궁금한 점을 남겨주세요. 비밀글도 가능합니다." />
      <CardContent>
        <div className="flex justify-end pb-4">
          <Link href="/qna/new">
            <Button variant="pastel">질문하기</Button>
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-indigo-50">
              <tr>
                <th className="p-4 font-bold text-slate-800">제목</th>
                <th className="p-4 font-bold text-slate-800">작성자</th>
                <th className="p-4 font-bold text-slate-800">작성일</th>
                <th className="p-4 font-bold text-slate-800">비밀글</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-t border-slate-200 hover:bg-slate-50">
                  <td className="p-4">
                    <Link href={`/qna/${p.id}`} className="font-semibold hover:underline">
                      {p.title}
                    </Link>
                  </td>
                  <td className="p-4 text-slate-700">{p.name}</td>
                  <td className="p-4 text-slate-700">{new Date(p.createdAt).toLocaleDateString("ko-KR")}</td>
                  <td className="p-4">{p.isSecret ? "🔒" : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          * 비밀글은 작성 시 설정한 비밀번호로 확인할 수 있어요.
        </p>
      </CardContent>
    </Card>
  );
}
