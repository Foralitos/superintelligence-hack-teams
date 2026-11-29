import config from "@/config";

export const getSEOTags = ({
  title,
  description,
  keywords,
  openGraph,
  canonicalUrlRelative,
  extraTags,
} = {}) => {
  return {
    title: title || `${config.appName} — Super Intelligence para equipos en macOS`,
    description: description || config.appDescription,
    keywords: keywords || [
      "Chamby",
      "Super Intelligence",
      "Linear",
      "macOS",
      "Dynamic Island",
      "Equipos",
      "Seguimiento automático",
    ],
    applicationName: config.appName,
    metadataBase: new URL(
      process.env.NODE_ENV === "development"
        ? "http://localhost:3000/"
        : `https://${config.domainName}/`
    ),
    openGraph: {
      title: openGraph?.title || `${config.appName} — Trabaja normal. Chamby actualiza Linear.`,
      description: openGraph?.description || config.appDescription,
      url: openGraph?.url || `https://${config.domainName}/`,
      siteName: config.appName,
      locale: "es_MX",
      type: "website",
    },
    twitter: {
      title: openGraph?.title || `${config.appName} — Super Intelligence para equipos`,
      description: openGraph?.description || config.appDescription,
      card: "summary_large_image",
    },
    ...(canonicalUrlRelative && {
      alternates: { canonical: canonicalUrlRelative },
    }),
    ...extraTags,
  };
};

export const renderSchemaTags = () => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "http://schema.org",
          "@type": "SoftwareApplication",
          name: config.appName,
          description: config.appDescription,
          operatingSystem: "macOS 14+",
          applicationCategory: "ProductivityApplication",
          author: {
            "@type": "Person",
            name: "Fora Delgado",
          },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }),
      }}
    />
  );
};
