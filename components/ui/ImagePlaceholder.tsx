interface ImagePlaceholderProps {
  className?: string;
  label?: string;
  aspectRatio?: "square" | "landscape" | "portrait" | "hero";
}

const aspectClasses = {
  square: "aspect-square",
  landscape: "aspect-video",
  portrait: "aspect-[3/4]",
  hero: "aspect-[16/9]",
};

export default function ImagePlaceholder({
  className = "",
  label = "홍시 사진",
  aspectRatio = "landscape",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`${aspectClasses[aspectRatio]} bg-gradient-to-br from-persimmon-200 via-persimmon-400 to-persimmon-700 rounded-2xl flex flex-col items-center justify-center gap-2 ${className}`}
    >
      <span className="text-5xl select-none">🍊</span>
      <span className="text-white/80 text-sm font-medium">{label}</span>
    </div>
  );
}
