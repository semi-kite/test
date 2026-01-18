import Link from "next/link";
import { createQnaPost } from "./serverActions";
import { Card, CardHeader, CardContent, SoftCard } from "@/components/ui/Card";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function QnaNewPage() {
  return (
    <Card>
      <CardHeader title="질문하기" desc="빠르게 답변드릴게요. 비밀글도 가능합니다." />
      <CardContent>
        <div className="flex justify-end pb-4">
          <Link href="/qna">
            <Button variant="outline">목록</Button>
          </Link>
        </div>

        <form action={createQnaPost} className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-slate-800">이름</label>
              <Input name="name" required placeholder="홍길동" />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-800">연락처(선택)</label>
              <Input name="phone" placeholder="010-0000-0000" />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-800">제목</label>
            <Input name="title" required placeholder="고글 렌탈 가능한가요?" />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-800">내용</label>
            <Textarea name="content" rows={8} required placeholder="문의 내용을 작성해주세요." />
          </div>

          <SoftCard>
            <div className="p-4 space-y-3">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <input type="checkbox" name="isSecret" defaultChecked />
                비밀글로 작성하기
              </label>

              <div>
                <label className="text-sm font-semibold text-slate-800">비밀번호(비밀글일 때 필요)</label>
                <Input type="password" name="password" placeholder="4자 이상" />
                <p className="mt-1 text-xs text-slate-500">* 비밀번호는 해시로 저장됩니다.</p>
              </div>
            </div>
          </SoftCard>

          <Button variant="pastel" className="w-full py-3 text-base">
            등록하기
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
