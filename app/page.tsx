import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { navItems } from "@/data";
import { SEOShowcase } from "@/components/SEOShowcase";
import { SearchSystem } from "@/components/SearchSystem";
import { ToolsSection } from "@/components/ToolsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { FAQSection } from "@/components/FAQSection";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <>
      <FloatingNav navItems={navItems} />

      <main className="relative flex flex-col bg-background">
        <Hero />
        <Grid />
        <SEOShowcase />
        <SearchSystem />
        <RecentProjects />
        <ToolsSection />
        <ProcessSection />
        <AboutSection />
        <FAQSection />
        <Footer />
      </main>
    </>
  );
}
