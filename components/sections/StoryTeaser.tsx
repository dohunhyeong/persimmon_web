import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Button from "@/components/ui/Button";

export default function StoryTeaser() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <ImagePlaceholder aspectRatio="landscape" label="형씨 부자 농장 사진" />
        <div>
          <span className="inline-block bg-leaf-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
            농장 이야기
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-persimmon-900 mb-4 leading-tight">
            아버지와 아들이 함께<br />가꾸는 홍시 농장
          </h2>
          <p className="text-earth-700 text-base leading-relaxed mb-4">
            청도군에서 아버지와 함께 감나무를 재배하고 있습니다.
            매년 10월이 되면 울긋불긋 물든 감을 직접 수확하여
            가장 달고 맛있는 홍시를 보내드립니다.
          </p>
          <p className="text-earth-700 text-base leading-relaxed mb-8">
            청도는 일교차가 커서 당도 높은 홍시가 자라기에 최적의 환경입니다.
            씨없는 청도 반시를 정성껏 숙성시킨 홍시, 한번 드셔보세요.
          </p>
          <Button href="/story" variant="outline">
            농장 이야기 더 보기
          </Button>
        </div>
      </div>
    </section>
  );
}
