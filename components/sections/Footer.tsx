export default function Footer() {
  return (
    <footer className="bg-white py-[24px] md:py-[40px] px-[20px] border-t border-[#EEEEEE]">
      <div className="max-w-[640px] md:max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
        <div className="text-[#1A1A1A] font-bold text-[14px] md:text-[16px]">
          ChaluGhadamodi © 2026
        </div>
        <div className="flex items-center gap-[16px] md:gap-[24px]">
          <a href="#" className="text-[#6B6B6B] text-[12px] md:text-[14px] font-medium hover:text-[#0C3559] transition-colors">Privacy Policy</a>
          <span className="text-[#EEEEEE]">·</span>
          <a href="#" className="text-[#6B6B6B] text-[12px] md:text-[14px] font-medium hover:text-[#0C3559] transition-colors">Terms</a>
          <span className="text-[#EEEEEE]">·</span>
          <a href="#" className="text-[#6B6B6B] text-[12px] md:text-[14px] font-medium hover:text-[#0C3559] transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
