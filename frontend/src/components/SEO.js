import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE } from "@/data/site";

const ORIGIN = typeof window !== "undefined" ? window.location.origin : "";

export const SEO = ({ title, description, type = "website", schema = null, image = "/images/vanda-vale.jpg" }) => {
  const location = useLocation();
  const url = `${ORIGIN}${location.pathname}`;
  const fullTitle = title || "Vanda Vale | Solicitadora em Leiria";
  const desc =
    description ||
    "Vanda Vale, Solicitadora em Leiria (Cédula 10333). Compra e venda de imóveis, heranças, partilhas, procurações e constituição de empresas. Atendimento presencial e online.";

  const baseSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Vanda Vale | Solicitadora",
    description: desc,
    url: ORIGIN,
    telephone: "+351939088952",
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address,
      addressLocality: "Leiria",
      postalCode: "2400-084",
      addressCountry: "PT",
    },
    openingHours: "Mo-Fr 09:00-19:00",
    founder: { "@type": "Person", name: "Vanda Vale", jobTitle: "Solicitadora" },
    areaServed: "Portugal",
    priceRange: "$$",
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${ORIGIN}${image}`} />
      <meta property="og:locale" content="pt_PT" />
      <meta property="og:site_name" content="Vanda Vale | Solicitadora" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <script type="application/ld+json">{JSON.stringify(baseSchema)}</script>
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
};
