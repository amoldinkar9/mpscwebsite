import { SiteSettings } from "@/lib/types";

export default function FinalCTA({ settings }: { settings: SiteSettings }) {
  return (
    <section className="bg-[#0C3559] py-[48px] md:py-[100px] px-[20px] text-center">
      <div className="max-w-[340px] md:max-w-[800px] mx-auto">
        <h2 className="text-white font-bold text-[22px] md:text-[48px] leading-[1.3] mb-2 md:mb-6">
          {settings.final_h2 || "Rajyaseva 10 June. Gat-B 14 June."}
        </h2>
        <p className="text-white text-[15px] md:text-[20px] mb-[20px] md:mb-[40px] text-white/90">
          {settings.final_subtext || "Chalu Ghadamodi तयारी आत्ता करा — नंतर नाही."}
        </p>

        <div className="flex items-center justify-center gap-2 md:gap-6 flex-wrap mb-[24px] md:mb-[48px] bg-white/10 py-3 md:py-4 px-6 rounded-full inline-flex">
          <span className="text-white font-bold text-[12px] md:text-[16px]">{settings.final_usp_1 || "₹9 फक्त"}</span>
          <span className="text-white/50 text-[12px] md:text-[16px]">·</span>
          <span className="text-white font-bold text-[12px] md:text-[16px]">{settings.final_usp_2 || "Instant Access"}</span>
          <span className="text-white/50 text-[12px] md:text-[16px]">·</span>
          <span className="text-white font-bold text-[12px] md:text-[16px]">{settings.final_usp_3 || "Lifetime Explanation"}</span>
        </div>

        <a
          href="#tests"
          className="w-full md:w-auto md:min-w-[400px] mx-auto bg-white text-[#E8580A] font-bold text-[16px] md:text-[20px] rounded-[12px] md:rounded-[16px] py-[16px] md:py-[24px] px-[28px] md:px-[48px] hover:bg-[#F5F5F5] hover:scale-105 transform transition-all mb-[6px] md:mb-[16px] min-h-[52px] flex items-center justify-center shadow-lg"
        >
          {settings.final_cta || "₹9 मध्ये Test सुरू करा"}
        </a>
        <p className="text-white/80 text-[12px] md:text-[14px]">
          {settings.final_micro_text || "10,000+ Students ने आधीच सुरू केलं आहे"}
        </p>
      </div>
    </section>
  );
}
