import dynamic from "next/dynamic";
import Approach from "@/components/Approach";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { navItems } from "@/data";
import { SEOShowcase } from "@/components/SEOShowcase";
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
      enableSystem
      disableTransitionOnChange
    >
      <main className="overflow-clip relative bg-background flex justify-center items-center flex-col mx-auto sm:px-10 px-5">
        <div className="max-w-7xl w-full">
          <FloatingNav navItems={navItems} />
          <Hero />
          <Grid />
          <RecentProjects />
          <SEOShowcase />
          <ProcessSection />
          <Approach />
          <FAQSection />
          <Footer />
        </div>
      </main>
    </ThemeProviderClient>
  );
}
