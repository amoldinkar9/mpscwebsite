import { Lock, Zap, Infinity } from "lucide-react";
import { SiteSettings } from "@/lib/types";

export default function Hero({ settings }: { settings: SiteSettings }) {
  return (
    <section className="w-full bg-white pt-[48px] md:pt-[80px] px-[20px] pb-[40px] md:pb-[80px] flex flex-col items-center text-center">
      {/* Element 1: Badge */}
      <div className="bg-[#FAECE7] text-[#993C1D] text-[11px] md:text-[13px] font-bold uppercase rounded-full px-[14px] md:px-[20px] py-[5px] md:py-[8px] tracking-wide mb-[12px] md:mb-[20px]">
        {settings.hero_badge || "MPSC 2026 • Rajyaseva + Gat-B"}
      </div>

      {/* Element 2: H1 */}
      <h1 className="text-[#0C3559] font-bold text-[28px] md:text-[48px] lg:text-[56px] leading-[1.35] max-w-[340px] md:max-w-[800px] mb-[14px] md:mb-[24px]">
        {settings.hero_h1 || "MPSC Exam आधी Chalu Ghadamodi पक्के करा — फक्त ₹9 मध्ये."}
      </h1>

      {/* Element 3: Subheadline */}
      <p className="text-[#6B6B6B] text-[15px] md:text-[18px] leading-[1.8] max-w-[340px] md:max-w-[700px] mb-[24px] md:mb-[32px]">
        {settings.hero_subheadline || "Current Affairs + Static GS एकत्र Revise करा. Payment नंतर Test लगेच Unlock. Explanation Profile मध्ये Lifetime Save."}
      </p>

      {/* Element 4: Primary CTA */}
      <a
        href="#tests"
        className="w-full max-w-[340px] md:max-w-[400px] bg-[#E8580A] text-white font-bold text-[16px] md:text-[18px] rounded-[12px] md:rounded-[16px] py-[16px] md:py-[20px] px-[24px] hover:bg-[#C4480A] transition-colors mb-[6px] block min-h-[52px]"
      >
        {settings.hero_cta || "₹9 मध्ये Test सुरू करा"}
      </a>
      <p className="text-[#6B6B6B] text-[12px] md:text-[14px] mb-[20px] md:mb-[32px]">
        {settings.hero_micro_text || "Payment नंतर लगेच Test Unlock — Waiting नाही"}
      </p>

      {/* Element 5: Trust Strip */}
      <div className="flex items-center justify-center gap-2 md:gap-6 max-w-[340px] md:max-w-[800px] mx-auto flex-wrap">
        <div className="flex items-center gap-1.5 md:gap-2">
          <Lock size={16} className="text-[#6B6B6B] md:w-[20px] md:h-[20px]" />
          <span className="text-[12px] md:text-[14px] text-[#6B6B6B]">Secure Payment</span>
        </div>
        <div className="w-[1px] h-[12px] md:h-[16px] bg-[#EEEEEE]"></div>
        <div className="flex items-center gap-1.5 md:gap-2">
          <Zap size={16} className="text-[#6B6B6B] md:w-[20px] md:h-[20px]" />
          <span className="text-[12px] md:text-[14px] text-[#6B6B6B]">Instant Access</span>
        </div>
        <div className="w-[1px] h-[12px] md:h-[16px] bg-[#EEEEEE]"></div>
        <div className="flex items-center gap-1.5 md:gap-2">
          <Infinity size={16} className="text-[#6B6B6B] md:w-[20px] md:h-[20px]" />
          <span className="text-[12px] md:text-[14px] text-[#6B6B6B]">Lifetime Explanation</span>
        </div>
      </div>
    </section>
  );
}
