import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/consulting-data";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brandName} | 자산가치를 설계하는 프리미엄 부동산 자문`,
  description:
    "상업용 빌딩 매입·매각, 자산 밸류업, 맞춤형 부동산 포트폴리오 전략을 제공하는 김기환 부동산 컨설팅입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased selection:bg-[#0f4c4c] selection:text-white">
        {children}
      </body>
    </html>
  );
}
