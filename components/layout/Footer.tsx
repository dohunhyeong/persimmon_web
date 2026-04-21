import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import { contactInfo } from "@/data/contact";

export default function Footer() {
  return (
    <footer className="bg-earth-900 text-earth-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h2 className="font-display text-xl font-bold text-persimmon-400 mb-2">청도 형씨 농장</h2>
            <p className="text-sm text-earth-300 leading-relaxed">
              경상북도 청도에서 아버지와 아들이<br />
              정성껏 재배한 씨없는 홍시를<br />
              산지에서 직접 보내드립니다.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-persimmon-200 mb-3">연락처</h3>
            <ul className="space-y-2 text-sm text-earth-300">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-persimmon-400 shrink-0" />
                <a href={`tel:${contactInfo.phone}`} className="hover:text-persimmon-300 transition-colors">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-persimmon-400 shrink-0 mt-0.5" />
                <span>{contactInfo.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={14} className="text-persimmon-400 shrink-0 mt-0.5" />
                <span>{contactInfo.businessHours}</span>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-persimmon-200 mb-3">바로가기</h3>
            <ul className="space-y-1.5 text-sm text-earth-300">
              {[
                { href: "/products", label: "상품 안내" },
                { href: "/story", label: "농장 이야기" },
                { href: "/gallery", label: "갤러리" },
                { href: "/contact", label: "연락처" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-persimmon-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-earth-600 mt-8 pt-6 text-xs text-earth-500 text-center">
          <p>© {new Date().getFullYear()} 청도 형씨 농장. All rights reserved.</p>
          <p className="mt-1">경상북도 청도군 | 사업자등록번호: 000-00-00000</p>
        </div>
      </div>
    </footer>
  );
}
