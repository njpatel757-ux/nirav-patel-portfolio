import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../../config/siteConfig';

const SEO = ({
  title = `${siteConfig.name} - ${siteConfig.role}`,
  description = 'Experienced Full Stack Developer with 4+ years specializing in React, Node.js, and modern web technologies. Available for freelance projects.',
  keywords = 'full stack developer, react developer, node.js, web development, freelance developer, portfolio',
  ogImage = '/og-image.svg',
  url = siteConfig.domain,
}) => {
  const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  const fullUrl = `${url}${path}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${url}${ogImage}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: siteConfig.domain,
        email: `mailto:${siteConfig.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: siteConfig.location,
        },
        sameAs: [
          siteConfig.social.github,
          siteConfig.social.linkedin,
          siteConfig.social.twitter,
        ],
      },
      {
        '@type': 'WebSite',
        name: `${siteConfig.name} Portfolio`,
        url: siteConfig.domain,
        description,
      },
    ],
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={siteConfig.name} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={fullUrl} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={`${siteConfig.name} Portfolio`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />
      <meta name="twitter:creator" content={siteConfig.twitterHandle} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
};

export default SEO;
