import { Phone, CreditCard, Package } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { contactInfo } from "@/data/contact";

const steps = [
  {
    step: "01",
    icon: Phone,
    title: "전화 주문",
    description: `${contactInfo.phone}으로 전화하시어 원하는 상품, 수량, 배송지를 알려주세요.`,
    color: "bg-persimmon-100 text-persimmon-600",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "계좌이체",
    description: `안내 계좌(${contactInfo.accountBank} ${contactInfo.accountNumber})로 입금 후 문자로 입금 확인을 알려주세요.`,
    color: "bg-earth-100 text-earth-600",
  },
  {
    step: "03",
    icon: Package,
    title: "수확 발송",
    description: "입금 확인 후 당일 수확하여 바로 발송합니다. 운송장 번호를 문자로 알려드립니다.",
    color: "bg-leaf-500/10 text-leaf-700",
  },
];

export default function OrderInstructions() {
  return (
    <section className="py-16 bg-earth-50">
      <div className="max-w-4xl mx-auto px-4">
        <SectionTitle
          title="주문 방법"
          subtitle="간단하게 전화 한 통으로 신선한 청도 홍시를 받아보세요."
        />
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.step} className="relative bg-white rounded-2xl p-6 shadow-sm border border-earth-200">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 text-earth-300 text-xl font-bold z-10">
                    →
                  </div>
                )}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${step.color}`}>
                  <Icon size={22} />
                </div>
                <div className="text-xs font-bold text-earth-400 mb-1">STEP {step.step}</div>
                <h3 className="font-bold text-persimmon-900 text-lg mb-2">{step.title}</h3>
                <p className="text-earth-700 text-sm leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

        {/* Account Info Box */}
        <div className="bg-persimmon-50 border border-persimmon-200 rounded-2xl p-6 mb-8">
          <h4 className="font-bold text-persimmon-900 mb-3">입금 계좌 안내</h4>
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <div>
              <p className="text-earth-600 text-xs mb-0.5">은행</p>
              <p className="font-semibold text-earth-900">{contactInfo.accountBank}</p>
            </div>
            <div>
              <p className="text-earth-600 text-xs mb-0.5">계좌번호</p>
              <p className="font-semibold text-earth-900">{contactInfo.accountNumber}</p>
            </div>
            <div>
              <p className="text-earth-600 text-xs mb-0.5">예금주</p>
              <p className="font-semibold text-earth-900">{contactInfo.accountHolder}</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button href={contactInfo.phone} tel size="lg">
            <Phone size={20} />
            지금 전화 주문하기
          </Button>
        </div>
      </div>
    </section>
  );
}
