interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionTitle({ title, subtitle, centered = true }: SectionTitleProps) {
  return (
    <div className={`mb-10 ${centered ? "text-center" : ""}`}>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-persimmon-900 mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-earth-600 text-lg leading-relaxed max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
