import "./globals.css";
import Header from "@/components/Header";
import FloatingKakaoButton from "@/components/FloatingKakaoButton";
import Footer from "@/components/Footer";
import BottomCTA from "@/components/BottomCTA";
import { site } from "@/config/site";

export const metadata = {
  title: site.name,
  description: "스키/보드 렌탈, 예약 접수 + Q&A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="pb-24">
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-10">{children}
        <FloatingKakaoButton /></main>
        <Footer />
        <BottomCTA />
      </body>
    </html>
  );
}