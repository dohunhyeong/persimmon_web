import { Phone, MapPin, Clock, Banknote } from "lucide-react";
import Button from "@/components/ui/Button";
import { contactInfo } from "@/data/contact";

export default function ContactCards() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {/* Phone */}
      <div className="bg-persimmon-50 border border-persimmon-200 rounded-2xl p-6 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 bg-persimmon-600 rounded-full flex items-center justify-center">
          <Phone size={22} className="text-white" />
        </div>
        <div>
          <p className="text-earth-600 text-xs font-medium mb-1">전화 주문</p>
          <a
            href={`tel:${contactInfo.phone}`}
            className="font-bold text-persimmon-900 text-lg hover:text-persimmon-600 transition-colors"
          >
            {contactInfo.phone}
          </a>
        </div>
        <Button href={contactInfo.phone} tel size="sm" className="w-full">
          전화하기
        </Button>
      </div>

      {/* Location */}
      <div className="bg-earth-50 border border-earth-200 rounded-2xl p-6 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 bg-earth-600 rounded-full flex items-center justify-center">
          <MapPin size={22} className="text-white" />
        </div>
        <div>
          <p className="text-earth-600 text-xs font-medium mb-1">농장 위치</p>
          <p className="font-bold text-earth-900 text-sm leading-relaxed">{contactInfo.address}</p>
        </div>
      </div>

      {/* Hours */}
      <div className="bg-leaf-500/5 border border-leaf-500/30 rounded-2xl p-6 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 bg-leaf-500 rounded-full flex items-center justify-center">
          <Clock size={22} className="text-white" />
        </div>
        <div>
          <p className="text-earth-600 text-xs font-medium mb-1">운영 시간</p>
          <p className="font-semibold text-earth-900 text-sm leading-relaxed">
            {contactInfo.businessHours}
          </p>
        </div>
      </div>

      {/* Account */}
      <div className="bg-persimmon-900 rounded-2xl p-6 flex flex-col items-center text-center gap-3">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
          <Banknote size={22} className="text-white" />
        </div>
        <div>
          <p className="text-persimmon-300 text-xs font-medium mb-1">입금 계좌</p>
          <p className="font-bold text-white text-sm">{contactInfo.accountBank}</p>
          <p className="text-persimmon-200 text-sm">{contactInfo.accountNumber}</p>
          <p className="text-persimmon-300 text-xs mt-1">예금주: {contactInfo.accountHolder}</p>
        </div>
      </div>
    </div>
  );
}
