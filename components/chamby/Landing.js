import { renderSchemaTags } from "@/libs/seo";
import Navbar from "@/components/chamby/Navbar";
import HeroDesktop from "@/components/chamby/HeroDesktop";
import BeforeAfter from "@/components/chamby/BeforeAfter";
import FeatureCards from "@/components/chamby/FeatureCards";
import TeamFeatures from "@/components/chamby/TeamFeatures";
import PrivacyAndCta from "@/components/chamby/PrivacyAndCta";
import HtmlLang from "@/components/chamby/HtmlLang";

// La landing completa en un idioma. `t` es locales/en.js o locales/es.js.
export default function Landing({ t }) {
  return (
    <>
      {renderSchemaTags(t.seo.description)}
      <HtmlLang lang={t.lang} />
      <div className="min-h-screen bg-white text-[#070709]">
        <Navbar t={t.nav} />
        <main>
          <HeroDesktop t={t.hero} waitlist={t.waitlist} lang={t.lang} />
          <BeforeAfter t={t.before} />
          <FeatureCards t={t.features} />
          <TeamFeatures t={t.team} />
          <PrivacyAndCta t={t.cta} waitlist={t.waitlist} lang={t.lang} />
        </main>
      </div>
    </>
  );
}
