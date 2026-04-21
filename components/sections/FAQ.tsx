"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { faqItems } from "@/data/faq";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle title="자주 묻는 질문" />
        <div className="space-y-3">
          {faqItems.map((item) => (
            <div
              key={item.id}
              className="border border-earth-200 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="w-full text-left px-6 py-4 flex items-center justify-between bg-white hover:bg-earth-50 transition-colors"
              >
                <span className="font-semibold text-earth-900 pr-4">{item.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-persimmon-500 shrink-0 transition-transform duration-200 ${
                    openId === item.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openId === item.id && (
                <div className="px-6 pb-5 bg-earth-50 border-t border-earth-200">
                  <p className="text-earth-700 leading-relaxed pt-4">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
