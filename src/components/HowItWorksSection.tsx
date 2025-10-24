import React from 'react';
import { CheckCircle, CreditCard, Tv } from 'lucide-react';

const steps = [
  {
    icon: CreditCard,
    title: "1️⃣ Choose Your Plan",
    description: "Select the IPTV subscription plan that best fits your streaming needs and budget.",
  },
  {
    icon: CheckCircle,
    title: "2️⃣ Enter Device Info",
    description: "Provide details about your streaming device to ensure seamless activation and compatibility.",
  },
  {
    icon: Tv,
    title: "3️⃣ Receive Activation",
    description: "Get instant activation details and instructions delivered directly to your email.",
  },
  {
    icon: Tv, // Reusing Tv icon, could be a different one if available
    title: "4️⃣ Enjoy Streaming",
    description: "Log in to your device and start enjoying unlimited access to premium content.",
  },
];

const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-accent">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out transform hover:-translate-y-2"
            >
              <step.icon size={48} className="text-accent mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
              <p className="text-gray-300">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;