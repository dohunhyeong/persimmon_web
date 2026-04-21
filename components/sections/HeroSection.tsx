import { Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { contactInfo } from "@/data/contact";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-earth-50 via-persimmon-50 to-earth-100 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <span className="inline-block bg-persimmon-100 text-persimmon-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            경북 청도 산지 직배송
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-persimmon-900 leading-tight mb-4">
            달고 부드러운<br />
            <span className="text-persimmon-600">씨없는 홍시</span>
          </h1>
          <p className="text-earth-700 text-lg leading-relaxed mb-8">
            경상북도 청도에서 아버지와 아들이 정성껏 키운<br />
            <strong>형씨 농장 청도 홍시</strong>를 산지에서 직접 보내드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button href={contactInfo.phone} tel size="lg">
              <Phone size={20} />
              지금 주문하기
            </Button>
            <Button href="/products" variant="outline" size="lg">
              상품 보기
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <ImagePlaceholder aspectRatio="landscape" label="청도 홍시 대표 사진" className="shadow-2xl" />
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-4 py-3 border border-earth-200">
            <p className="text-xs text-earth-600 font-medium">제철 한정</p>
            <p className="text-persimmon-900 font-bold text-sm">10월 ~ 12월</p>
          </div>
          <div className="absolute -top-4 -right-4 bg-persimmon-600 rounded-2xl shadow-lg px-4 py-3 text-white">
            <p className="text-xs font-medium opacity-80">3kg 기준</p>
            <p className="font-bold text-sm">25,000원</p>
          </div>
        </div>
      </div>
    </section>
  );
}
