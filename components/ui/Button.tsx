import Link from "next/link";

type Variant = "primary" | "outline" | "ghost";

interface ButtonProps {
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  as?: "a" | "button";
  tel?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-persimmon-600 hover:bg-persimmon-700 text-white shadow-sm",
  outline:
    "border-2 border-persimmon-600 text-persimmon-600 hover:bg-persimmon-600 hover:text-white",
  ghost:
    "text-persimmon-600 hover:bg-persimmon-100",
};

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  variant = "primary",
  href,
  onClick,
  children,
  className = "",
  size = "md",
  tel = false,
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all active:scale-95 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    if (tel) {
      return (
        <a href={`tel:${href}`} className={base}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={base}>
      {children}
    </button>
  );
}
