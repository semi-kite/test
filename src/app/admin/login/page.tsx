import { loginAdmin } from "./serverActions";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader title="관리자 로그인" desc='환경변수 "ADMIN_TOKEN" 값을 입력하면 대시보드로 이동합니다.' />
        <CardContent>
          <form action={loginAdmin} className="space-y-3">
            <Input type="password" name="token" placeholder="ADMIN_TOKEN" required />
            <Button variant="pastel" className="w-full py-3 text-base">
              로그인
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
