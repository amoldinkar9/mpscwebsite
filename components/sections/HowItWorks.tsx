import { SiteSettings } from "@/lib/types";

export default function HowItWorks({ settings }: { settings: SiteSettings }) {
  const steps = [
    {
      num: 1,
      title: settings.how_it_works_step1_title || "Test निवडा",
      desc: settings.how_it_works_step1_desc || "Chalu Ghadamodi Test Series मधून Rajyaseva किंवा Gat-B साठी Test निवडा."
    },
    {
      num: 2,
      title: settings.how_it_works_step2_title || "₹9 UPI Payment करा",
      desc: settings.how_it_works_step2_desc || "Google Pay, PhonePe, Paytm — कुठल्याही UPI ने. Payment Confirm = Test लगेच Unlock."
    },
    {
      num: 3,
      title: settings.how_it_works_step3_title || "Test सोडवा — Lifetime Revise करा",
      desc: settings.how_it_works_step3_desc || "Instant Score मिळतो. Explanation Profile मध्ये कायमचं Save — Exam आधी कधीही Revise करा."
    }
  ];

  return (
    <section className="bg-[#F5F5F5] py-[40px] md:py-[80px] px-[20px]">
      <div className="max-w-[340px] md:max-w-[1000px] mx-auto">
        <h2 className="text-[#0C3559] font-bold text-[22px] md:text-[40px] leading-[1.3] text-center mb-[32px] md:mb-[64px]">
          {settings.how_it_works_h2 || "3 Steps — Test सुरू!"}
        </h2>

        <div className="relative">
          {/* Connecting line (mobile vertical, desktop horizontal) */}
          <div className="absolute left-[18px] top-[18px] bottom-[18px] w-[1px] border-l border-dashed border-[#E8580A] md:hidden"></div>
          <div className="hidden md:block absolute top-[24px] left-[48px] right-[48px] h-[1px] border-t border-dashed border-[#E8580A]"></div>
          
          <div className="flex flex-col md:flex-row gap-[32px] md:gap-[48px] relative z-10">
            {steps.map((step) => (
              <div key={step.num} className="flex md:flex-col gap-[16px] md:gap-[24px] flex-1 md:items-center md:text-center">
                <div className="w-[36px] md:w-[48px] h-[36px] md:h-[48px] rounded-full bg-[#E8580A] text-white font-bold flex items-center justify-center shrink-0 md:text-[20px] shadow-md border-4 border-[#F5F5F5]">
                  {step.num}
                </div>
                <div className="pt-[6px] md:pt-0">
                  <h3 className="text-[#0C3559] font-bold text-[15px] md:text-[20px] leading-tight mb-2 md:mb-4">
                    {step.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-[13px] md:text-[16px] leading-[1.6] md:leading-[1.7]">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[32px] md:mt-[64px] flex flex-col items-center">
          <a
            href="#tests"
            className="w-full md:w-auto md:min-w-[300px] bg-[#E8580A] text-white font-bold text-[16px] md:text-[18px] rounded-[12px] md:rounded-[16px] py-[16px] md:py-[20px] px-[24px] md:px-[40px] text-center hover:bg-[#C4480A] transition-colors mb-[6px] md:mb-[12px] min-h-[52px] flex items-center justify-center"
          >
            {settings.hero_cta || "₹9 मध्ये Test सुरू करा"}
          </a>
          <p className="text-[#6B6B6B] text-[12px] md:text-[14px] text-center font-medium">
            ₹9 — Instant Access — Lifetime Explanation
          </p>
        </div>
      </div>
    </section>
  );
}
