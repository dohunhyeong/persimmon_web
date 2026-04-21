import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import type { ProductPackage } from "@/types";

interface ProductCardProps {
  product: ProductPackage;
  phone: string;
}

export default function ProductCard({ product, phone }: ProductCardProps) {
  return (
    <div
      className={`relative bg-white rounded-2xl overflow-hidden shadow-md border transition-shadow hover:shadow-xl flex flex-col ${
        product.isPopular ? "border-persimmon-500 ring-2 ring-persimmon-400" : "border-earth-300"
      }`}
    >
      {product.isPopular && (
        <div className="absolute top-3 right-3 z-10 bg-persimmon-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          BEST
        </div>
      )}

      <ImagePlaceholder aspectRatio="landscape" label={`${product.name} 홍시`} className="rounded-none rounded-t-2xl" />

      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <h3 className="font-display text-xl font-bold text-persimmon-900">{product.name}</h3>
          <p className="text-earth-600 text-sm">{product.weight}</p>
        </div>

        <p className="text-earth-900 text-sm mb-4 leading-relaxed">{product.description}</p>

        <ul className="space-y-1.5 mb-5">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm text-earth-700">
              <Check size={14} className="text-leaf-500 shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <div className="flex items-end justify-between mb-3">
            <span className="text-2xl font-bold text-persimmon-900">
              {product.price.toLocaleString()}원
            </span>
            <span className="text-xs text-earth-600 bg-earth-100 px-2 py-1 rounded-full">
              {product.shippingNote}
            </span>
          </div>
          <Button href={phone} tel variant="primary" className="w-full">
            전화로 주문하기
          </Button>
        </div>
      </div>
    </div>
  );
}
