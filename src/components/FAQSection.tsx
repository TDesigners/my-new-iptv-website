import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "What is IPTV and how does it work?",
    answer: "IPTV (Internet Protocol Television) delivers television content over internet protocol networks. Instead of traditional broadcast methods, IPTV streams content directly to your device via the internet, offering a wide range of channels and on-demand media.",
  },
  {
    question: "What devices are compatible with Ranked IPTV?",
    answer: "Ranked IPTV is compatible with a wide array of devices, including Smart TVs (Samsung, LG, Sony), Android Boxes, Amazon Fire Stick, iOS and Android mobile devices, MAG boxes, and more. Our support team can help you with setup on your preferred device.",
  },
  {
    question: "Do you offer a free trial?",
    answer: "Currently, we do not offer a free trial. However, our monthly plan allows you to experience our premium service with minimal commitment.",
  },
  {
    question: "How many channels and VOD titles do you offer?",
    answer: "We provide access to over 15,000 live channels and a vast library of more than 50,000 movies and series (VOD), ensuring there's always something for everyone.",
  },
  {
    question: "What if I experience buffering or freezing?",
    answer: "Our service is built on anti-freeze servers designed for stable streaming. If you encounter any issues, our 24/7 support team is ready to assist you in troubleshooting and resolving the problem quickly.",
  },
  {
    question: "How do I renew my subscription?",
    answer: "You can easily renew your subscription by visiting our 'Plans' page and selecting your desired duration. Follow the prompts to complete the renewal process.",
  },
];

const FAQSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-900 text-white">
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-accent">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-700">
              <AccordionTrigger className="text-lg md:text-xl text-left hover:no-underline py-4">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 text-base text-left pb-4">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;