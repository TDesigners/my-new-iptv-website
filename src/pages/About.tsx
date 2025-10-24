import React from 'react';
import { Helmet } from 'react-helmet';
import { siteConfig } from '@/config/site';

const AboutUsPage: React.FC = () => {
  const pageTitle = `About Us - ${siteConfig.name}`;
  const pageDescription = "Learn more about Ranked IPTV, our mission to provide premium streaming access, and our commitment to quality and customer satisfaction.";
  const pageUrl = `${siteConfig.seo.openGraph.url}/about`;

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
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-accent mb-12">About Ranked IPTV</h1>
        <div className="max-w-3xl mx-auto space-y-8 text-lg leading-relaxed">
          <p>
            Welcome to <span className="font-semibold text-accent">{siteConfig.name}</span>, your premier destination for high-quality streaming access. Our mission is to revolutionize your entertainment experience by providing unparalleled access to a vast world of content, anytime, anywhere.
          </p>
          <p>
            We understand the evolving landscape of digital entertainment, and we are committed to delivering a seamless, reliable, and diverse streaming service. With <span className="font-semibold text-accent">{siteConfig.name}</span>, you gain access to over 15,000 live channels from across the globe, covering every genre imaginable – from thrilling sports and breaking news to captivating movies and engaging documentaries.
          </p>
          <p>
            Beyond live television, our extensive Video-On-Demand (VOD) library boasts over 50,000 movies and series. Whether you're in the mood for the latest blockbusters, timeless classics, or binge-worthy TV shows, our constantly updated collection ensures you'll always find something to enjoy.
          </p>
          <p>
            At the core of our service are our state-of-the-art anti-freeze servers, meticulously maintained to guarantee a smooth and uninterrupted viewing experience. We pride ourselves on minimizing buffering and freezing, so you can immerse yourself fully in your chosen content.
          </p>
          <p>
            Customer satisfaction is our top priority. That's why our dedicated support team is available 24/7 to assist you with any questions, technical issues, or guidance you might need. We believe in providing not just a service, but a complete and enjoyable entertainment solution.
          </p>
          <p>
            Join the <span className="font-semibold text-accent">{siteConfig.name}</span> family today and redefine your streaming journey.
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutUsPage;