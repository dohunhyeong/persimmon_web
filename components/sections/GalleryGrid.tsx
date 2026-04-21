import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

const galleryItems = [
  { label: "청도 홍시 클로즈업", aspectRatio: "square" as const },
  { label: "수확한 홍시 바구니", aspectRatio: "landscape" as const },
  { label: "감나무 전경", aspectRatio: "portrait" as const },
  { label: "홍시 선별 작업", aspectRatio: "square" as const },
  { label: "포장 완료 박스", aspectRatio: "landscape" as const },
  { label: "농장 전경", aspectRatio: "square" as const },
];

export default function GalleryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {galleryItems.map((item, i) => (
        <div key={i} className="overflow-hidden rounded-2xl hover:scale-[1.02] transition-transform duration-200">
          <ImagePlaceholder aspectRatio={item.aspectRatio} label={item.label} className="rounded-none" />
        </div>
      ))}
    </div>
  );
}
