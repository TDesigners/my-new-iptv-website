import React from 'react';
import PricingSection from '@/components/PricingSection';
import { Helmet } from 'react-helmet';
import { siteConfig } from '@/config/site';

const PlansPage: React.FC = () => {
  const pageTitle = `Plans - ${siteConfig.name}`;
  const pageDescription = "Explore all IPTV plans with detailed pricing, features, channel count, and supported devices. Choose your premium streaming access today!";
  const pageUrl = `${siteConfig.seo.openGraph.url}/plans`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        {/* OpenGraph Meta Tags */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        {siteConfig.seo.openGraph.images.map((image, index) => (
          <meta key={index} property="og:image" content={image.url} />
        ))}
        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content={siteConfig.seo.twitter.card} />
        <meta name="twitter:site" content={siteConfig.seo.twitter.site} />
        <meta name="twitter:creator" content={siteConfig.seo.twitter.creator} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-accent mb-12">Our IPTV Plans</h1>
        <PricingSection />
      </div>
    </>
  );
};

export default PlansPage;