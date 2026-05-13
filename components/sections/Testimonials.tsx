import { Star } from "lucide-react";
import type { Testimonial, SiteSettings } from "@/lib/types";

export default function Testimonials({ testimonials, settings }: { testimonials: Testimonial[], settings: SiteSettings }) {
  return (
    <section className="bg-white py-[40px] md:py-[80px] px-[20px]">
      <div className="max-w-[340px] md:max-w-[1000px] mx-auto">
        <h2 className="text-[#0C3559] font-bold text-[22px] md:text-[40px] leading-[1.3] text-center mb-[24px] md:mb-[56px]">
          {settings.testimonials_h2 || "Students काय म्हणतात?"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] md:gap-[24px]">
          {testimonials.slice(0, 3).map((t) => (
            <div key={t.id} className="bg-white border border-[#EEEEEE] rounded-[12px] md:rounded-[20px] p-[18px] md:p-[24px] hover:shadow-lg transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-[12px] mb-[16px]">
                  <div className="w-[40px] md:w-[48px] h-[40px] md:h-[48px] rounded-full bg-[#EEEEEE] text-[#6B6B6B] flex items-center justify-center font-bold text-[14px] md:text-[16px]">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-[14px] md:text-[16px] text-[#0C3559]">
                      {t.name}
                    </div>
                    <div className="text-[#6B6B6B] text-[12px] md:text-[14px]">
                      {t.exam}
                    </div>
                  </div>
                </div>
                <p className="text-[#1A1A1A] text-[14px] md:text-[16px] leading-[1.8] italic mt-[12px]">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-[2px] mt-[16px] md:mt-[24px]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-[#E8580A] fill-[#E8580A] md:w-[16px] md:h-[16px]" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
