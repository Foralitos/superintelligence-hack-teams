import config from "@/config";

export const getSEOTags = ({
  title,
  description,
  keywords,
  openGraph,
  canonicalUrlRelative,
  locale,
  extraTags,
} = {}) => {
  return {
    title: title || `${config.appName} — Work as usual. Chamby updates Linear.`,
    description: description || config.appDescription,
    keywords: keywords || [
      "Chamby",
      "Linear",
      "macOS",
      "Dynamic Island",
      "standup",
      "task tracking",
      "seguimiento de tareas",
    ],
    applicationName: config.appName,
    metadataBase: new URL(
      process.env.NODE_ENV === "development"
        ? "http://localhost:3000/"
        : `https://${config.domainName}/`
    ),
    openGraph: {
      title: openGraph?.title || title || `${config.appName} — Work as usual. Chamby updates Linear.`,
      description: openGraph?.description || description || config.appDescription,
      url: openGraph?.url || `https://${config.domainName}/`,
      siteName: config.appName,
      locale: locale || "en_US",
      type: "website",
    },
    twitter: {
      title: openGraph?.title || title || `${config.appName} — Work as usual. Chamby updates Linear.`,
      description: openGraph?.description || description || config.appDescription,
      card: "summary_large_image",
    },
    ...(canonicalUrlRelative && {
      alternates: {
        canonical: canonicalUrlRelative,
        // Las dos versiones de la landing, para que los buscadores las relacionen.
        languages: { en: "/", es: "/es" },
      },
    }),
    ...extraTags,
  };
};

export const renderSchemaTags = (description) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "http://schema.org",
          "@type": "SoftwareApplication",
          name: config.appName,
          description: description || config.appDescription,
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
