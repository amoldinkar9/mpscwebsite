import { ChevronDown } from "lucide-react";
import type { FAQ as FAQType, SiteSettings } from "@/lib/types";

export default function FAQ({ faqs, settings }: { faqs: FAQType[], settings: SiteSettings }) {
  return (
    <section className="bg-[#F5F5F5] py-[40px] md:py-[80px] px-[20px]">
      <div className="max-w-[340px] md:max-w-[800px] mx-auto">
        <h2 className="text-[#0C3559] font-bold text-[22px] md:text-[40px] leading-[1.3] text-center mb-[24px] md:mb-[56px]">
          {settings.faq_h2 || "तुमच्या मनात प्रश्न आहेत?"}
        </h2>

        <div className="flex flex-col gap-[8px] md:gap-[16px]">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-white border border-[#EEEEEE] rounded-[8px] md:rounded-[12px] overflow-hidden hover:shadow-sm transition-shadow">
              <div className="px-[18px] md:px-[32px] py-[16px] md:py-[24px] flex justify-between items-start gap-4">
                <h3 className="text-[#0C3559] font-bold text-[14px] md:text-[18px] leading-[1.5]">
                  {faq.question}
                </h3>
                <ChevronDown size={16} className="text-[#0C3559] shrink-0 mt-0.5 md:mt-1 md:w-[20px] md:h-[20px]" />
              </div>
              <div className="px-[18px] md:px-[32px] pb-[16px] md:pb-[24px] pt-0">
                <p className="text-[#6B6B6B] text-[13px] md:text-[16px] leading-[1.8]">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
