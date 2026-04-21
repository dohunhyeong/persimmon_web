import type { Metadata } from "next";
import { Noto_Sans_KR, Nanum_Myeongjo } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCallBtn from "@/components/layout/FloatingCallBtn";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto",
});

const nanumMyeongjo = Nanum_Myeongjo({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-myeongjo",
});

export const metadata: Metadata = {
  title: {
    default: "청도 형씨 농장 | 씨없는 홍시 산지 직배송",
    template: "%s | 청도 형씨 농장",
  },
  description:
    "경북 청도에서 재배한 씨없는 홍시를 산지에서 직접 배송해 드립니다. 형씨 부자가 정성껏 키운 달고 맛있는 청도 홍시.",
  keywords: [
    "청도 홍시",
    "씨없는 홍시",
    "홍시 주문",
    "홍시 택배",
    "청도 특산물",
    "경북 홍시",
    "청도 반시",
    "홍시 산지 직배송",
  ],
  metadataBase: new URL("https://hyeongfarm.vercel.app"),
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "청도 형씨 농장",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSansKR.variable} ${nanumMyeongjo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCallBtn />
      </body>
    </html>
  );
}
