import { Leaf, Package, Truck, Heart } from "lucide-react";

const badges = [
  {
    icon: Leaf,
    title: "직접 재배",
    description: "형씨 부자가 직접 재배한\n청도 산지 홍시",
  },
  {
    icon: Package,
    title: "씨없는 홍시",
    description: "청도 특산 씨없는 반시를\n홍시로 숙성",
  },
  {
    icon: Truck,
    title: "산지 직배송",
    description: "수확 후 당일 또는\n익일 바로 발송",
  },
  {
    icon: Heart,
    title: "정성껏 선별",
    description: "최상품만 엄선하여\n보냉 포장 배송",
  },
];

export default function TrustBadges() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="flex flex-col items-center text-center p-5 rounded-2xl bg-earth-50 border border-earth-200 hover:border-persimmon-300 transition-colors"
              >
                <div className="w-12 h-12 bg-persimmon-100 rounded-full flex items-center justify-center mb-3">
                  <Icon size={24} className="text-persimmon-600" />
                </div>
                <h3 className="font-bold text-persimmon-900 mb-1">{badge.title}</h3>
                <p className="text-earth-600 text-sm leading-relaxed whitespace-pre-line">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
