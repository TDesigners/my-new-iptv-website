import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I install IPTV on my device?",
      answer: "Installation is simple and quick. After purchase, you'll receive detailed setup instructions via email. Our service works on Smart TVs, Android, iOS, Firestick, MAG boxes, and more. We also offer free setup assistance for all customers.",
    },
    {
      question: "What internet speed do I need?",
      answer: "We recommend a minimum of 10 Mbps for SD quality, 25 Mbps for HD, and 50 Mbps for 4K streaming. However, our anti-freeze technology adapts to your connection to ensure smooth playback even on slower speeds.",
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes! We offer a 24-hour money-back guarantee. If you're not satisfied with our service within the first 24 hours, contact our support team for a full refund—no questions asked.",
    },
    {
      question: "How many devices can I use simultaneously?",
      answer: "All our plans support streaming on 1 device at a time. If you need multiple connections, please contact us for a custom multi-device plan tailored to your needs.",
    },
    {
      question: "What channels are included?",
      answer: "We offer 22,000+ channels including sports (NFL, NBA, UFC, Soccer), movies, TV series, international channels, kids content, and more. Content includes channels from USA, UK, Canada, Europe, Middle East, Asia, and Latin America.",
    },
    {
      question: "Is there a free trial?",
      answer: "We currently don't offer free trials, but we do have a flexible 1-month plan and a 24-hour money-back guarantee so you can try our service risk-free.",
    },
    {
      question: "How do I get support?",
      answer: "Our support team is available 24/7 via live chat, WhatsApp, or email. Premium and VIP customers get priority support with faster response times.",
    },
    {
      question: "Can I watch on multiple TVs in my home?",
      answer: "Each subscription allows 1 concurrent connection. For multiple TVs, you can either switch between devices or purchase additional connections. Contact us for multi-device pricing.",
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about our IPTV service
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={`item-${idx}`}
              className="border-2 border-primary/20 rounded-lg px-6 hover:border-primary/50 transition-all bg-card/50 backdrop-blur-sm data-[state=open]:border-primary data-[state=open]:shadow-lg data-[state=open]:shadow-primary/20"
            >
              <AccordionTrigger className="text-left hover:text-primary transition-colors py-5">
                <span className="font-semibold text-base">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Still Have Questions CTA */}
        <div className="mt-12 text-center p-8 rounded-xl bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border-2 border-primary/30 shadow-lg">
          <h3 className="text-2xl font-bold mb-2">Need More Help?</h3>
          <p className="text-muted-foreground mb-6">
            Contact our IPTV support team anytime – 24/7 customer service available
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/50 hover:scale-105 h-10 px-6"
          >
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
