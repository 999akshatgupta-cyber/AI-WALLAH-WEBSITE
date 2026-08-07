import { Helmet } from "react-helmet-async";

import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl, type PageSeo } from "@/lib/seo";

type SeoProps = PageSeo & {
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
};

const Seo = ({
  title,
  description,
  path,
  ogType = "website",
  image = DEFAULT_OG_IMAGE,
  jsonLd,
  noindex = false,
}: SeoProps) => {
  const url = absoluteUrl(path);
  const jsonLdPayload = jsonLd
    ? Array.isArray(jsonLd)
      ? { "@context": "https://schema.org", "@graph": jsonLd }
      : jsonLd
    : null;

  return (
    <Helmet prioritizeSeoTags defer={false}>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex ? <meta name="robots" content="noindex,nofollow" /> : <meta name="robots" content="index,follow" />}
      <meta httpEquiv="Content-Signal" content="ai-train=no, search=yes, ai-input=yes" />
      <meta name="content-signal" content="ai-train=no, search=yes, ai-input=yes" />

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLdPayload && (
        <script
          type="application/ld+json"
          // JSON-LD must stay unescaped for validators / crawlers
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPayload) }}
        />
      )}
    </Helmet>
  );
};

export default Seo;
