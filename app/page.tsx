import dynamic from "next/dynamic";

import Approach from "@/components/Approach";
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

const ThemeProviderClient = dynamic(
  () => import("@/app/provider").then((mod) => mod.ThemeProvider),
  { ssr: false }
);

export default function Home() {
  return (
    <ThemeProviderClient
      attribute="class"
      defaultTheme="light"
      forcedTheme="light"
      disableTransitionOnChange
    >
      <FloatingNav navItems={navItems} />

      <main className="relative flex flex-col bg-background">
        <Hero />
        <Grid />
        <RecentProjects />
        <SEOShowcase />
        <SearchSystem />
        <ToolsSection />
        <ProcessSection />
        <Approach />
        <FAQSection />
        <Footer />
      </main>
    </ThemeProviderClient>
  );
}
