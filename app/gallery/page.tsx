import type { Metadata } from "next";
import GalleryGrid from "@/components/sections/GalleryGrid";

export const metadata: Metadata = {
  title: "갤러리",
  description: "청도 형씨 농장 홍시 사진 갤러리. 청도 홍시, 농장 풍경, 수확 과정을 사진으로 만나보세요.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-persimmon-900 to-persimmon-700 py-16 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">갤러리</h1>
          <p className="text-persimmon-200 text-lg">
            청도 형씨 농장의 홍시와 농장 풍경을 사진으로 만나보세요.
          </p>
        </div>
      </section>
      <section className="py-16 bg-earth-50">
        <div className="max-w-6xl mx-auto px-4">
          <GalleryGrid />
          <p className="text-center text-earth-500 text-sm mt-8">
            실제 사진은 수확 시즌에 업로드됩니다.
          </p>
        </div>
      </section>
    </>
  );
}
