import { SiteSettings } from "@/lib/types";

export default function SocialProof({ settings }: { settings: SiteSettings }) {
  const stats = [
    { value: settings.proof_1_value || "10,000+", label: settings.proof_1_label || "Students ने Test दिली" },
    { value: settings.proof_2_value || "₹9", label: settings.proof_2_label || "एका चहापेक्षा कमी" },
    { value: settings.proof_3_value || "Instant", label: settings.proof_3_label || "Payment नंतर Access" },
    { value: settings.proof_4_value || "Lifetime", label: settings.proof_4_label || "Explanation Profile मध्ये" },
  ];

  return (
    <section className="bg-[#F5F5F5] py-[28px] md:py-[60px] px-[20px]">
      <div className="max-w-[340px] md:max-w-[1000px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-[#EEEEEE] border border-[#EEEEEE] rounded-[12px] md:rounded-[20px] overflow-hidden shadow-sm">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#F5F5F5] py-[16px] md:py-[32px] px-[12px] md:px-[24px] text-center flex flex-col justify-center items-center hover:bg-white transition-colors">
              <div className="font-bold text-[24px] md:text-[40px] text-[#0C3559] leading-tight mb-1 md:mb-3">
                {stat.value}
              </div>
              <div className="text-[12px] md:text-[16px] font-medium text-[#6B6B6B]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
