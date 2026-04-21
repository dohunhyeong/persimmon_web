import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import ProductCard from "@/components/ui/ProductCard";
import OrderInstructions from "@/components/sections/OrderInstructions";
import FAQ from "@/components/sections/FAQ";
import { products } from "@/data/products";
import { contactInfo } from "@/data/contact";
import { Truck, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "상품 안내",
  description:
    "청도 형씨 농장의 씨없는 홍시 패키지 안내. 1kg, 3kg, 5kg 다양한 패키지로 전화 주문하세요.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-persimmon-900 to-persimmon-700 py-16 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">상품 안내</h1>
          <p className="text-persimmon-200 text-lg">
            청도 형씨 농장의 씨없는 홍시를 다양한 패키지로 만나보세요.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-earth-50">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="패키지 선택" subtitle="원하는 수량에 맞는 패키지를 선택하세요." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} phone={contactInfo.phone} />
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-earth-50 rounded-2xl p-6 border border-earth-200">
            <div className="flex items-center gap-2 mb-4">
              <Truck size={20} className="text-persimmon-600" />
              <h3 className="font-bold text-persimmon-900 text-lg">배송 안내</h3>
            </div>
            <ul className="space-y-2 text-sm text-earth-700">
              <li>• 택배사: CJ대한통운</li>
              <li>• 배송 기간: 입금 확인 후 당일~익일 발송, 1~2일 배송</li>
              <li>• 3kg 이상 주문 시 무료배송 (1kg 패키지는 배송비 3,000원)</li>
              <li>• 홍시 특성상 보냉 아이스팩과 함께 발송합니다.</li>
              <li>• 산간/도서 지역은 추가 배송비가 발생할 수 있습니다.</li>
            </ul>
            <div className="flex items-start gap-2 mt-4 p-3 bg-persimmon-50 rounded-xl border border-persimmon-200">
              <AlertCircle size={16} className="text-persimmon-600 shrink-0 mt-0.5" />
              <p className="text-persimmon-800 text-sm">
                홍시는 물러진 과일 특성상 배송 중 일부 손상될 수 있습니다. 수령 당일 파손 시
                사진과 함께 연락 주시면 보상해 드립니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <OrderInstructions />
      <FAQ />
    </>
  );
}
