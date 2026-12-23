import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../../config/siteConfig';

const SEO = ({ 
  title = `${siteConfig.name} - ${siteConfig.role}`, 
  description = 'Experienced Full Stack Developer with 4+ years specializing in React, Node.js, and modern web technologies. Available for freelance projects.',
  keywords = 'full stack developer, react developer, node.js, web development, freelance developer',
  ogImage = '/og-image.svg',
  url = siteConfig.domain
}) => {
  const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  const fullUrl = url + (typeof window !== 'undefined' ? window.location.pathname : '');
  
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
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={`${siteConfig.name} Portfolio`} />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content={siteConfig.twitterHandle} />
    </Helmet>
  );
};

export default SEO;
