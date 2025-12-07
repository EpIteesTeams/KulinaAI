import Hero from "@/components/hero";
import MenuShowcase from "@/components/menu-showcase";
import SellingPoints from "@/components/selling-points";
import Testimonials from "@/components/testimonials";
import CTASection from "@/components/cta-section";
import FloatingChat from "@/components/floating-chat";
import { getMenuData } from "@/data/menu";

export default function Home() {
  const menu = getMenuData();

  return (
    <main className="relative overflow-hidden bg-mesh-radial pb-40 sm:pb-24">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(77,144,255,0.12),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(245,158,11,0.12),transparent_30%),radial-gradient(circle_at_10%_80%,rgba(19,45,120,0.12),transparent_28%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 space-y-16 sm:space-y-24">
        <Hero />
        <MenuShowcase items={menu} />
        <SellingPoints />
        <Testimonials />
        <CTASection />
      </div>
      <FloatingChat menu={menu} />
    </main>
  );
}
