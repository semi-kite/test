import Link from "next/link";
import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

function cookieName(postId: string) {
  return `qna_access_${postId}`;
}

export default async function QnaOpenPage({ params }: { params: { id: string } }) {
  const cookie = cookies().get(cookieName(params.id))?.value ?? "";
  if (cookie !== "ok") {
    return (
      <Card>
        <CardHeader title="접근 불가" desc="비밀번호 확인이 필요합니다." />
        <CardContent>
          <Link href={`/qna/${params.id}`}>
            <Button variant="outline">돌아가기</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  const post = await prisma.qnaPost.findUnique({ where: { id: params.id } });
  if (!post) {
    return (
      <Card>
        <CardHeader title="게시글 없음" />
        <CardContent>
          <Link href="/qna">
            <Button variant="outline">목록</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader title={post.title} desc={`${post.name} · ${new Date(post.createdAt).toLocaleString("ko-KR")} · 🔒 비밀글`} />
      <CardContent>
        <div className="flex justify-end pb-4">
          <Link href="/qna">
            <Button variant="outline">목록</Button>
          </Link>
        </div>
        <div className="rounded-2xl border border-slate-300 bg-white p-6 whitespace-pre-wrap leading-relaxed">
          {post.content}
        </div>
      </CardContent>
    </Card>
  );
}
