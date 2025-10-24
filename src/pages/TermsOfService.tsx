import React from 'react';
import { Helmet } from 'react-helmet';
import { siteConfig } from '@/config/site';

const TermsOfServicePage: React.FC = () => {
  const pageTitle = `Terms of Service - ${siteConfig.name}`;
  const pageDescription = "Read the terms of service for Ranked IPTV to understand the rules and regulations governing the use of our streaming services.";
  const pageUrl = `${siteConfig.seo.openGraph.url}/terms-of-service`;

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
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-accent mb-12">Terms of Service</h1>
        <div className="max-w-3xl mx-auto space-y-8 text-lg leading-relaxed">
          <p>
            Welcome to <span className="font-semibold text-accent">{siteConfig.name}</span>. These Terms of Service ("Terms") govern your access to and use of our IPTV streaming services, including our website, applications, and any content provided by us (collectively, the "Service"). By accessing or using the Service, you agree to be bound by these Terms.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">1. Acceptance of Terms</h2>
          <p>
            By creating an account, purchasing a subscription, or using any part of our Service, you acknowledge that you have read, understood, and agree to be bound by these Terms, as well as our Privacy Policy. If you do not agree with these Terms, you must not use our Service.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">2. Changes to Terms</h2>
          <p>
            We reserve the right to modify or update these Terms at any time. We will notify you of any significant changes by posting the new Terms on our website. Your continued use of the Service after such modifications constitutes your acceptance of the revised Terms.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">3. Service Access and Use</h2>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li><span className="font-semibold">Eligibility:</span> You must be at least 18 years old or the age of majority in your jurisdiction to use our Service.</li>
            <li><span className="font-semibold">Account Responsibility:</span> You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.</li>
            <li><span className="font-semibold">Prohibited Conduct:</span> You agree not to use the Service for any illegal or unauthorized purpose, including but not limited to:
              <ul className="list-circle list-inside ml-6 space-y-1">
                <li>Distributing or reselling our content.</li>
                <li>Using the Service to transmit any unlawful, harmful, or offensive material.</li>
                <li>Attempting to interfere with the proper working of the Service.</li>
              </ul>
            </li>
          </ul>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">4. Subscriptions and Payments</h2>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li><span className="font-semibold">Subscription Plans:</span> We offer various subscription plans. Details of these plans, including pricing and duration, are available on our website.</li>
            <li><span className="font-semibold">Billing:</span> Subscriptions are billed in advance on a recurring basis. You agree to pay all fees and applicable taxes associated with your subscription.</li>
            <li><span className="font-semibold">Refunds:</span> All sales are final. We do not offer refunds for any subscription purchases.</li>
          </ul>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">5. Intellectual Property</h2>
          <p>
            All content and materials available on the Service, including but not limited to text, graphics, logos, images, and software, are the property of <span className="font-semibold text-accent">{siteConfig.name}</span> or its licensors and are protected by copyright, trademark, and other intellectual property laws.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">6. Disclaimer of Warranties</h2>
          <p>
            The Service is provided "as is" and "as available" without any warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or free from viruses or other harmful components.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">7. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, <span className="font-semibold text-accent">{siteConfig.name}</span> shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from (a) your access to or use of or inability to access or use the Service; (b) any conduct or content of any third party on the Service; or (c) unauthorized access, use, or alteration of your transmissions or content.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">8. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of [Your Country/State], without regard to its conflict of law provisions.
          </p>

          <h2 className="text-3xl font-bold text-accent mt-10 mb-4">9. Contact Information</h2>
          <p>
            If you have any questions about these Terms, please contact us at <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-accent transition-colors">{siteConfig.contactEmail}</a>.
          </p>

          <p className="text-sm text-gray-500 mt-10">
            Last updated: October 24, 2025
          </p>
        </div>
      </div>
    </>
  );
};

export default TermsOfServicePage;