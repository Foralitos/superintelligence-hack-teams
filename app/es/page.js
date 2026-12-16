import es from "@/locales/es";
import { getSEOTags } from "@/libs/seo";
import Landing from "@/components/chamby/Landing";

export const metadata = getSEOTags({
  title: es.seo.title,
  description: es.seo.description,
  canonicalUrlRelative: "/es",
  locale: es.seo.ogLocale,
});

export default function HomePageSpanish() {
  return <Landing t={es} />;
}
