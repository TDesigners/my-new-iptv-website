import React from 'react';
import { Tv, Film, Snowflake, LifeBuoy } from 'lucide-react';

const features = [
  {
    icon: Tv,
    title: "15,000+ Live Channels",
    description: "Access a vast selection of live TV channels from around the globe, covering sports, news, entertainment, and more.",
  },
  {
    icon: Film,
    title: "50,000+ Movies & Series (VOD)",
    description: "Dive into an extensive library of on-demand movies and TV series, constantly updated with new content.",
  },
  {
    icon: Snowflake,
    title: "Anti-Freeze Servers",
    description: "Enjoy uninterrupted streaming with our robust, high-performance servers designed to prevent buffering and freezing.",
  },
  {
    icon: LifeBuoy,
    title: "24/7 Support",
    description: "Our dedicated support team is available around the clock to assist you with any questions or technical issues.",
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-900 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-accent">Why Choose Ranked IPTV?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out transform hover:-translate-y-2"
            >
              <feature.icon size={48} className="text-accent mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;