import { site } from "@/config/site";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function LocationPage() {
  return (
    <Card>
      <CardHeader title="오시는 길" />
      <CardContent>
        <div className="space-y-2">
          <div className="text-sm text-slate-600">주소</div>
          <div className="font-semibold">{site.address}</div>

          <div className="text-sm text-slate-600 mt-4">주차 안내</div>
          <div className="text-sm text-slate-700">매장 주변 주차 가능 (현장 안내)</div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a href={site.naverMapUrl} target="_blank" rel="noreferrer">
              <Button variant="pastel" className="px-5 py-3 text-base">
                네이버 지도 열기
              </Button>
            </a>
            <a href={`tel:${site.phone}`}>
              <Button variant="outline" className="px-5 py-3 text-base">
                전화 문의
              </Button>
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
