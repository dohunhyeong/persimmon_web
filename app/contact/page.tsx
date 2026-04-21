import type { Metadata } from "next";
import ContactCards from "@/components/sections/ContactCards";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { contactInfo } from "@/data/contact";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "연락처",
  description:
    "청도 형씨 농장 연락처 및 주문 안내. 전화 주문으로 신선한 청도 홍시를 받아보세요.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-persimmon-900 to-persimmon-700 py-16 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">연락처</h1>
          <p className="text-persimmon-200 text-lg">
            전화로 편하게 주문하세요. 친절하게 안내해 드리겠습니다.
          </p>
        </div>
      </section>

      <section className="py-16 bg-earth-50">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="연락 방법" subtitle="궁금한 점이 있으시면 편하게 전화 주세요." />
          <ContactCards />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-persimmon-600 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold mb-4">지금 바로 주문하세요</h2>
          <p className="text-persimmon-100 mb-8 text-lg">
            달고 부드러운 청도 씨없는 홍시를<br />
            산지에서 직접 받아보실 수 있습니다.
          </p>
          <Button
            href={contactInfo.phone}
            tel
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-persimmon-700"
          >
            <Phone size={20} />
            {contactInfo.phone} 전화하기
          </Button>
        </div>
      </section>
    </>
  );
}
