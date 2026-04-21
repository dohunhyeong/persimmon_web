import type { Metadata } from "next";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "농장 이야기",
  description:
    "경상북도 청도에서 아버지와 아들이 함께 가꾸는 형씨 농장 이야기. 청도 씨없는 홍시의 재배 과정을 소개합니다.",
};

const farmingSteps = [
  { month: "봄 (3~4월)", emoji: "🌸", title: "꽃 피움", desc: "감나무에 하얀 꽃이 피어납니다." },
  { month: "여름 (6~8월)", emoji: "🌿", title: "성장", desc: "초록빛 감이 무럭무럭 자랍니다." },
  { month: "가을 (9~10월)", emoji: "🍂", title: "결실", desc: "감이 붉게 물들며 익어갑니다." },
  { month: "수확 (10~12월)", emoji: "🍊", title: "수확 & 발송", desc: "직접 수확 후 당일 발송합니다." },
];

export default function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-persimmon-900 py-24 text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <ImagePlaceholder aspectRatio="hero" label="" className="rounded-none h-full" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">농장 이야기</h1>
          <p className="text-persimmon-200 text-lg">
            아버지와 아들이 함께 가꾸는 형씨 농장의 이야기
          </p>
        </div>
      </section>

      {/* Family Story */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-persimmon-100 text-persimmon-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              형씨 부자 농장
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-persimmon-900 mb-6 leading-tight">
              두 세대가 함께<br />가꾸는 홍시 농장
            </h2>
            <div className="space-y-4 text-earth-700 leading-relaxed">
              <p>
                경상북도 청도군에서 아버지와 함께 감나무를 재배하고 있습니다.
                아버지가 오랜 세월 동안 쌓아온 재배 노하우와 젊은 세대의 열정이 만나
                더 좋은 홍시를 만들어내고 있습니다.
              </p>
              <p>
                청도는 감 재배에 최적의 환경을 갖추고 있습니다. 낮과 밤의 일교차가 크고,
                풍부한 일조량 덕분에 당도 높고 맛 좋은 홍시가 자랍니다.
              </p>
              <p>
                특히 청도 씨없는 반시는 청도에서만 재배되는 특산물로,
                씨가 없어 먹기 편하고 과육이 꽉 차 있습니다.
                이 반시를 정성껏 숙성시켜 달고 부드러운 홍시로 만들어 보내드립니다.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ImagePlaceholder aspectRatio="portrait" label="아버지 농부" />
            <ImagePlaceholder aspectRatio="portrait" label="아들 농부" />
          </div>
        </div>
      </section>

      {/* Cheongdo Region */}
      <section className="py-16 bg-earth-50">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <ImagePlaceholder aspectRatio="landscape" label="청도 풍경" />
          <div>
            <span className="inline-block bg-leaf-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              청도 지역 소개
            </span>
            <h2 className="font-display text-3xl font-bold text-persimmon-900 mb-6 leading-tight">
              왜 청도 홍시가<br />유명할까요?
            </h2>
            <div className="space-y-4 text-earth-700 leading-relaxed">
              <p>
                경상북도 청도군은 대한민국 최대 감 주산지 중 하나입니다.
                청도 씨없는 반시는 지리적표시 특산물로 지정되어 있으며,
                전국에서 그 맛과 품질을 인정받고 있습니다.
              </p>
              <p>
                청도의 독특한 지형과 기후 조건 - 해발 200m 이상의 분지 지형,
                큰 일교차, 풍부한 햇빛 - 이 씨없는 반시를 달고 맛있게 만드는
                비결입니다.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { label: "일교차", value: "15°C 이상" },
                { label: "연평균 일조", value: "2,200시간" },
                { label: "재배 역사", value: "100년 이상" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl p-3 text-center border border-earth-200">
                  <p className="font-bold text-persimmon-600 text-lg">{stat.value}</p>
                  <p className="text-earth-600 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Farming Process */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <SectionTitle title="재배 과정" subtitle="봄부터 겨울까지, 홍시가 만들어지는 과정입니다." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {farmingSteps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                {i < farmingSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full text-earth-300 text-lg -translate-x-1/2 z-10">
                    →
                  </div>
                )}
                <div className="w-16 h-16 bg-persimmon-100 rounded-full flex items-center justify-center text-3xl mb-3">
                  {step.emoji}
                </div>
                <p className="text-xs text-earth-500 font-medium mb-1">{step.month}</p>
                <h3 className="font-bold text-persimmon-900 mb-1">{step.title}</h3>
                <p className="text-earth-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
