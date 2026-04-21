import SectionTitle from "@/components/ui/SectionTitle";
import ProductCard from "@/components/ui/ProductCard";
import Button from "@/components/ui/Button";
import { products } from "@/data/products";
import { contactInfo } from "@/data/contact";

export default function ProductPreview() {
  return (
    <section className="py-16 bg-earth-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          title="상품 안내"
          subtitle="청도 형씨 농장의 씨없는 홍시를 다양한 패키지로 만나보세요."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} phone={contactInfo.phone} />
          ))}
        </div>
        <div className="text-center">
          <Button href="/products" variant="outline" size="md">
            배송 안내 및 주문 방법 보기
          </Button>
        </div>
      </div>
    </section>
  );
}
