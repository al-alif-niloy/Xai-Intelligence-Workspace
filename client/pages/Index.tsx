import Automations from "@/components/site/Automations";
import DashboardPreview from "@/components/site/DashboardPreview";
import Footer from "@/components/site/Footer";
import Hero from "@/components/site/Hero";
import InsightFlow from "@/components/site/InsightFlow";

/**
 * Xai — Intelligence Workspace.
 * Single-page narrative: raw data → structured intelligence → insight → automation.
 */
export default function Index() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07100e] text-[#f1f4ef] selection:bg-[#b6f54d] selection:text-[#07100e]">
      <Hero />
      <InsightFlow />
      <DashboardPreview />
      <Automations />
      <Footer />
    </main>
  );
}
