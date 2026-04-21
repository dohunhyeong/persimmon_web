"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "홈" },
  { href: "/products", label: "상품 안내" },
  { href: "/story", label: "농장 이야기" },
  { href: "/gallery", label: "갤러리" },
  { href: "/contact", label: "연락처" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-earth-50 border-b border-earth-300 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="font-display text-persimmon-900 font-bold text-lg">청도 형씨 농장</span>
          <span className="text-earth-600 text-xs">씨없는 홍시 산지 직배송</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-persimmon-600 ${
                pathname === link.href
                  ? "text-persimmon-600 border-b-2 border-persimmon-600 pb-0.5"
                  : "text-earth-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-earth-900 p-1"
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav className="md:hidden bg-earth-50 border-t border-earth-300 px-4 py-3 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-sm font-medium py-2 px-3 rounded-lg transition-colors ${
                pathname === link.href
                  ? "bg-persimmon-100 text-persimmon-700"
                  : "text-earth-900 hover:bg-persimmon-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
