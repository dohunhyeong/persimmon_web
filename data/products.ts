import type { ProductPackage } from "@/types";

export const products: ProductPackage[] = [
  {
    id: "pkg-1kg",
    name: "소포장",
    weight: "1kg (3~4개)",
    price: 15000,
    description: "소량으로 먼저 맛보고 싶은 분께 추천드립니다. 달고 부드러운 청도 홍시를 경험해 보세요.",
    highlights: ["씨없는 청도 홍시", "당일 수확 직배송", "선물용 박스 포장"],
    imagePath: "/images/products/pkg-1kg.jpg",
    isPopular: false,
    shippingNote: "배송비 3,000원",
  },
  {
    id: "pkg-3kg",
    name: "기본",
    weight: "3kg (10~12개)",
    price: 25000,
    description: "가장 인기 있는 기본 패키지입니다. 가족이 함께 즐기기 딱 좋은 양입니다.",
    highlights: ["씨없는 청도 홍시", "무료배송", "보냉 아이스팩 포함"],
    imagePath: "/images/products/pkg-3kg.jpg",
    isPopular: true,
    shippingNote: "무료배송",
  },
  {
    id: "pkg-5kg",
    name: "가족용",
    weight: "5kg (17~20개)",
    price: 38000,
    description: "대가족이나 선물용으로 추천드립니다. 정성껏 선별한 최상품으로만 구성했습니다.",
    highlights: ["씨없는 청도 홍시", "무료배송", "선물 포장 옵션 가능"],
    imagePath: "/images/products/pkg-5kg.jpg",
    isPopular: false,
    shippingNote: "무료배송",
  },
];
