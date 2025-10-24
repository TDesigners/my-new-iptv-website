import React from 'react';
import { Helmet } from 'react-helmet';
import { siteConfig } from '@/config/site';

const PrivacyPolicyPage: React.FC = () => {
  const pageTitle = `Privacy Policy - ${siteConfig.name}`;
  const pageDescription = "Read the privacy policy of Ranked IPTV to understand how we collect, use, and protect your personal information.";
  const pageUrl = `${siteConfig.seo.openGraph.url}/privacy-policy`;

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
      <div className="container mx-auto px-4 py-16 md:py-24 text-foreground">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-accent mb-12">Privacy Policy</h1>
        <div className="max-w-3xl mx-auto space-y-8 text-lg leading-relaxed">
          <p>
            This Privacy Policy describes how <span className="font-semibold text-accent">{siteConfig.name}</span> ("we," "us," or "our") collects, uses, and discloses your personal information when you visit, use our services, or make a purchase from rankediptv.com (the "Site").
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">Information We Collect</h2>
          <p>
            We collect various types of information in connection with the services we provide, including:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li><span className="font-semibold">Personal Information:</span> Name, email address, WhatsApp number, country, device type, and MAC ID (if provided).</li>
            <li><span className="font-semibold">Usage Data:</span> Information about how you access and use our services, such as IP address, browser type, pages visited, and time spent on pages.</li>
            <li><span className="font-semibold">Transaction Data:</span> Details about products or services you have purchased from us.</li>
          </ul>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">How We Use Your Information</h2>
          <p>
            We use the information we collect for various purposes, including:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li>To provide and maintain our services.</li>
            <li>To process your orders and manage your subscriptions.</li>
            <li>To communicate with you, including sending order confirmations and support messages.</li>
            <li>To improve our website and services.</li>
            <li>For marketing and promotional purposes (with your consent).</li>
            <li>To comply with legal obligations.</li>
          </ul>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">Sharing Your Information</h2>
          <p>
            We may share your information with third parties in the following circumstances:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li>With service providers who assist us in operating our business (e.g., payment processors, email service providers).</li>
            <li>To comply with legal requirements or respond to lawful requests.</li>
            <li>In connection with a merger, acquisition, or sale of assets.</li>
          </ul>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">Data Security</h2>
          <p>
            We implement reasonable security measures to protect your personal information from unauthorized access, disclosure, alteration, and destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">Your Rights</h2>
          <p>
            You have certain rights regarding your personal information, including the right to access, correct, or delete your data. Please contact us to exercise these rights.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.
          </p>

          <p className="text-sm text-gray-500 mt-10">
            Last updated: October 24, 2025
          </p>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;