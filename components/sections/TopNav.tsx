import { Clock } from "lucide-react";
import { SiteSettings } from "@/lib/types";

export function StickyTopBar({ settings }: { settings: SiteSettings }) {
  return (
    <div className="sticky top-0 z-50 h-[36px] md:h-[40px] bg-[#FAECE7] border-b border-[#F5C4B3] flex items-center justify-center px-4">
      <div className="flex items-center gap-1.5 md:gap-2 justify-center max-w-[1200px] w-full">
        <Clock size={16} className="text-[#E8580A] md:w-[18px] md:h-[18px]" />
        <span className="text-[12px] md:text-[14px] font-bold text-[#712B13]">
          {settings.sticky_text || "Rajyaseva: 10 June | Gat-B: 14 June — वेळ कमी आहे"}
        </span>
      </div>
    </div>
  );
}

export function Navbar({ settings }: { settings: SiteSettings }) {
  return (
    <nav className="h-[56px] md:h-[72px] bg-white border-b border-[#EEEEEE] flex items-center justify-center px-[20px] sticky top-[36px] md:top-[40px] z-40 shadow-sm">
      <div className="flex items-center justify-between w-full max-w-[1200px]">
        <div className="font-bold text-[#0C3559] text-lg md:text-xl md:tracking-tight">
          {/* Placeholder for client brand name */}
          ChaluGhadamodi
        </div>
        <a
          href="#tests"
          className="bg-[#E8580A] text-white text-[14px] md:text-[15px] font-bold px-[18px] md:px-[24px] py-[8px] md:py-[10px] rounded-full hover:bg-[#C4480A] transition-colors"
        >
          {settings.navbar_cta || "₹9 मध्ये Test सुरू करा"}
        </a>
      </div>
    </nav>
  );
}
