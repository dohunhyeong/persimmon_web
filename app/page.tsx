import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import TrustBadges from "@/components/sections/TrustBadges";
import ProductPreview from "@/components/sections/ProductPreview";
import StoryTeaser from "@/components/sections/StoryTeaser";

export const metadata: Metadata = {
  title: "청도 형씨 농장 | 씨없는 홍시 산지 직배송",
  description:
    "경북 청도에서 형씨 부자가 재배한 씨없는 홍시. 달고 부드러운 청도 홍시를 산지에서 직접 받아보세요.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "청도 형씨 농장",
  description: "경상북도 청도 씨없는 홍시 산지 직배송",
  address: {
    "@type": "PostalAddress",
    addressLocality: "청도군",
    addressRegion: "경상북도",
    addressCountry: "KR",
  },
  priceRange: "₩15,000 - ₩38,000",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <TrustBadges />
      <ProductPreview />
      <StoryTeaser />
    </>
  );
}
