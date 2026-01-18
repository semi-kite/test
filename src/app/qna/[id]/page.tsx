import Link from "next/link";
import { prisma } from "@/lib/db";
import SecretGate from "./secretGate";
import { isAdmin } from "@/lib/adminAuth";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export default async function QnaDetailPage({ params }: { params: { id: string } }) {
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

  const admin = isAdmin();
  if (post.isSecret && !admin) {
    return <SecretGate postId={post.id} title={post.title} createdAt={post.createdAt} name={post.name} />;
  }

  return (
    <Card>
      <CardHeader
        title={post.title}
        desc={`${post.name} · ${new Date(post.createdAt).toLocaleString("ko-KR")}${post.isSecret ? " · 🔒 비밀글" : ""}${admin ? " · (관리자)" : ""}`}
      />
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
