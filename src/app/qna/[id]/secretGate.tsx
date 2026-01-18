import Link from "next/link";
import { verifySecretPost } from "./serverActions";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function SecretGate({
  postId, title, name, createdAt,
}: { postId: string; title: string; name: string; createdAt: Date }) {
  return (
    <Card>
      <CardHeader title={title} desc={`${name} · ${new Date(createdAt).toLocaleString("ko-KR")} · 🔒 비밀글`} />
      <CardContent>
        <div className="flex justify-end pb-4">
          <Link href="/qna">
            <Button variant="outline">목록</Button>
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-300 bg-white p-6">
          <div className="font-semibold text-slate-900">비밀번호 입력</div>
          <p className="mt-1 text-sm text-slate-600">작성 시 설정한 비밀번호로 확인할 수 있어요.</p>

          <form action={verifySecretPost} className="mt-4 space-y-3">
            <input type="hidden" name="postId" value={postId} />
            <Input type="password" name="password" required placeholder="비밀번호" />
            <Button variant="pastel" className="w-full py-3 text-base">
              확인
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
