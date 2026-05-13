import { getDb, mapRows } from "@/lib/db";
import type { Testimonial, FAQ as FAQType, SiteSettings } from "@/lib/types";

import { StickyTopBar, Navbar } from "@/components/sections/TopNav";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import PainSection from "@/components/sections/PainSection";
import SolutionFeatures from "@/components/sections/SolutionFeatures";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export const dynamic = "force-dynamic";

async function getPageData() {
  try {
    const db = await getDb();
    
    // Fetch settings
    const settingsRows = await db.prepare("SELECT * FROM site_settings").all();
    const settings: SiteSettings = {};
    if (settingsRows.results) {
      settingsRows.results.forEach((row: any) => {
        settings[row.key] = row.value;
      });
    }

    // Fetch testimonials & FAQs
    const [testimonials, faqs] = await Promise.all([
      db.prepare("SELECT * FROM testimonials WHERE published = 1 ORDER BY display_order").all(),
      db.prepare("SELECT * FROM faqs WHERE published = 1 ORDER BY display_order").all(),
    ]);

    return {
      settings,
      testimonials: testimonials.results.length ? mapRows<Testimonial>(testimonials.results as any) : [],
      faqs: faqs.results.length ? mapRows<FAQType>(faqs.results as any) : [],
    };
  } catch (error) {
    console.error("Failed to load DB data:", error);
    return { settings: {}, testimonials: [], faqs: [] };
  }
}

export default async function Home() {
  const { settings, testimonials, faqs } = await getPageData();

  return (
    <div className="min-h-screen bg-white">
      <StickyTopBar settings={settings} />
      <Navbar settings={settings} />
      <main>
        <Hero settings={settings} />
        <SocialProof settings={settings} />
        <PainSection settings={settings} />
        <SolutionFeatures settings={settings} />
        <HowItWorks settings={settings} />
        <Testimonials testimonials={testimonials} settings={settings} />
        <FAQ faqs={faqs} settings={settings} />
        <FinalCTA settings={settings} />
      </main>
      <Footer />
    </div>
  );
}
