import { renderSchemaTags } from "@/libs/seo";
import Navbar from "@/components/chamby/Navbar";
import HeroDesktop from "@/components/chamby/HeroDesktop";
import BeforeAfter from "@/components/chamby/BeforeAfter";
import FeatureCards from "@/components/chamby/FeatureCards";
import TeamFeatures from "@/components/chamby/TeamFeatures";
import PrivacyAndCta from "@/components/chamby/PrivacyAndCta";

export default function HomePage() {
  return (
    <>
      {renderSchemaTags()}
      <div className="min-h-screen bg-white text-[#070709]">
        <Navbar />
        <main>
          <HeroDesktop />
          <BeforeAfter />
          <FeatureCards />
          <TeamFeatures />
          <PrivacyAndCta />
        </main>
      </div>
    </>
  );
}
