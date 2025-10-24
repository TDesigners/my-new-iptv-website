import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import plansData from '../data/plans.json';
import { Check } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  duration: string;
  price: number;
  features: string[];
  channelCount: string;
  supportedDevices: string;
  description: string;
}

const PricingSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-900 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-accent">Our Flexible Plans</h2>
        <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto">
          Choose the perfect streaming access plan that fits your lifestyle. All plans come with premium features and dedicated support.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plansData.map((plan: Plan) => (
            <Card key={plan.id} className="flex flex-col bg-gray-800 border-gray-700 shadow-xl hover:shadow-2xl transition-shadow duration-300 ease-in-out transform hover:-translate-y-2">
              <CardHeader className="pb-4">
                <CardTitle className="text-accent text-3xl font-bold">{plan.name}</CardTitle>
                <CardDescription className="text-gray-400 text-lg">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow pt-4">
                <div className="text-5xl font-extrabold mb-4">
                  ${plan.price.toFixed(2)}
                  <span className="text-xl font-medium text-gray-400">/{plan.duration.toLowerCase().replace(' ', '')}</span>
                </div>
                <ul className="space-y-2 text-left text-gray-300">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <Check size={18} className="text-green-400 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-6">
                <Button asChild variant="premium" size="lg" className="w-full">
                  <Link to={`/checkout?plan=${plan.id}`}>Add to Cart</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;