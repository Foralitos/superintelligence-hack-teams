import en from "@/locales/en";
import { getSEOTags } from "@/libs/seo";
import Landing from "@/components/chamby/Landing";

export const metadata = getSEOTags({
  title: en.seo.title,
  description: en.seo.description,
  canonicalUrlRelative: "/",
  locale: en.seo.ogLocale,
});

export default function HomePage() {
  return <Landing t={en} />;
}
