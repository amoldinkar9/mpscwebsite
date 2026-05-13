import { SiteSettings } from "@/lib/types";

export default function PainSection({ settings }: { settings: SiteSettings }) {
  return (
    <section className="bg-white py-[40px] md:py-[80px] px-[20px] text-center">
      <div className="max-w-[340px] md:max-w-[800px] mx-auto">
        <h2 className="text-[#0C3559] font-bold text-[22px] md:text-[40px] leading-[1.3] mb-[20px] md:mb-[40px]">
          {settings.pain_h2 || "Merit List आणि Non-Merit List मध्ये फरक किती?"}
        </h2>
        
        <div className="border border-[#F5C4B3] bg-[#FAECE7] rounded-[12px] md:rounded-[24px] p-[20px] md:p-[40px] mb-[20px] md:mb-[40px] flex flex-col items-center justify-center transform md:scale-105 shadow-sm">
          <div className="text-[#E8580A] font-bold text-[32px] md:text-[56px] leading-tight mb-1 md:mb-4">
            {settings.pain_callout_big || "फक्त 2–3 Marks"}
          </div>
          <div className="text-[#6B6B6B] text-[14px] md:text-[20px] font-medium">
            {settings.pain_callout_small || "हा फरक Chalu Ghadamodi मधून येतो."}
          </div>
        </div>

        <p className="text-left md:text-center text-[#1A1A1A] text-[15px] md:text-[20px] leading-[1.9] md:leading-[1.8] mb-[24px] md:mb-[40px] md:max-w-[700px] mx-auto">
          {settings.pain_body || "बरेच Students Static GS साठी महिनोंमहिने मेहनत घेतात. पण Chalu Ghadamodi कडे दुर्लक्ष होतं. परिणाम? Merit List हुकते. आणखी एक वर्ष जातं."}
        </p>

        <p className="text-[#0C3559] font-bold text-[16px] md:text-[24px]">
          {settings.pain_rhetorical || "Chalu Ghadamodi आणि Static GS एकत्र Revise करता आलं तर?"}
        </p>
      </div>
    </section>
  );
}
