"use client";

import { Phone } from "lucide-react";
import { contactInfo } from "@/data/contact";

export default function FloatingCallBtn() {
  return (
    <a
      href={`tel:${contactInfo.phone}`}
      className="fixed bottom-6 right-4 z-50 flex items-center gap-2 bg-persimmon-600 hover:bg-persimmon-700 text-white px-5 py-3 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 md:bottom-8 md:right-8"
      aria-label="전화 주문하기"
    >
      <Phone size={18} />
      <span className="font-semibold text-sm">전화 주문</span>
    </a>
  );
}
