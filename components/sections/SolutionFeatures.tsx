import { Link as LinkIcon, Zap, Infinity, ClipboardList } from "lucide-react";
import { SiteSettings } from "@/lib/types";

export default function SolutionFeatures({ settings }: { settings: SiteSettings }) {
  const cards = [
    {
      icon: LinkIcon,
      title: "Current Affairs + Static GS Link",
      desc: "प्रत्येक Current Affairs Topic थेट Static GS शी Connected. एकाच वेळी दोन्ही Revise — वेळ वाचतो, Marks वाढतात."
    },
    {
      icon: Zap,
      title: "Payment → Instant Test Unlock",
      desc: "UPI Payment Confirm होताच Test लगेच Unlock. कुठलीही Waiting नाही, Email Confirm नाही."
    },
    {
      icon: Infinity,
      title: "Explanation Lifetime Profile मध्ये",
      desc: "Test दिल्यावर प्रत्येक प्रश्नाचं Explanation Profile मध्ये Lifetime Save. Exam च्या आदल्या रात्री पण Revise करा."
    },
    {
      icon: ClipboardList,
      title: "MPSC Exam Pattern MCQs",
      desc: "Rajyaseva आणि Gat-B दोन्ही Patterns नुसार प्रश्न. Instant Score + Detailed Explanation सोबत."
    }
  ];

  return (
    <section className="bg-white py-[40px] md:py-[80px] px-[20px]">
      <div className="max-w-[340px] md:max-w-[1000px] mx-auto">
        <div className="text-center mb-[24px] md:mb-[56px]">
          <h2 className="text-[#0C3559] font-bold text-[22px] md:text-[40px] leading-[1.3] mb-2 md:mb-4">
            {settings.solution_h2 || "हे Tests वेगळे का आहेत?"}
          </h2>
          <p className="text-[#6B6B6B] text-[14px] md:text-[20px] md:max-w-[600px] mx-auto">
            {settings.solution_subtext || "फक्त Current Affairs नाही — प्रत्येक प्रश्न Static GS शी Connected."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] md:gap-[24px]">
          {cards.map((card, i) => (
            <div key={i} className="bg-white border border-[#EEEEEE] rounded-[12px] md:rounded-[20px] p-[18px] md:p-[32px] hover:shadow-lg transition-shadow duration-300">
              <div className="bg-[#FAECE7] w-[48px] md:w-[64px] h-[48px] md:h-[64px] rounded-full flex items-center justify-center mb-4 md:mb-6">
                <card.icon size={24} className="text-[#E8580A] md:w-[32px] md:h-[32px]" />
              </div>
              <h3 className="text-[#0C3559] font-bold text-[15px] md:text-[22px] mt-[10px] md:mt-[16px]">
                {card.title}
              </h3>
              <p className="text-[#6B6B6B] text-[13px] md:text-[16px] leading-[1.7] md:leading-[1.8] mt-[6px] md:mt-[12px]">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
