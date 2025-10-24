import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { siteConfig } from '../config/site';

const HeroBanner: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-background to-gray-900 text-white py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg">
          Watch Anything, Anytime, Anywhere
          <br />
          <span className="text-accent">Premium IPTV Access</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
          Unlock a world of entertainment with thousands of live channels, movies, and series.
          Enjoy seamless streaming with anti-freeze servers and 24/7 support.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild variant="hero" size="lg" className="px-8 py-3 text-lg">
            <Link to="/plans">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="px-8 py-3 text-lg border-white hover:bg-white hover:text-background">
            <Link to="/plans">View Plans</Link>
          </Button>
        </div>
      </div>
      {/* Background elements for visual appeal */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero-iptv.jpg"
          alt="IPTV Streaming"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background to-gray-900 opacity-80"></div>
      </div>
    </section>
  );
};

export default HeroBanner;