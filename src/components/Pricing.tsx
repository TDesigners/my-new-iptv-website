import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star, Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Pricing = () => {
  const plans = [
    {
      name: "Basic IPTV Plan – 1 Month Access",
      shortName: "1 Month",
      price: "$14.99",
      period: "/month",
      description: "Buy IPTV 1 Month Plan – Perfect for trying our service",
      featured: false,
      features: [
        "22,000+ Live Channels",
        "Premium Movies & Series",
        "HD & 4K Streaming",
        "Anti-freeze Technology",
        "24/7 Customer Support",
        "Works on All Devices",
      ],
    },
    {
      name: "Pro IPTV Plan – 3 Months Access",
      shortName: "3 Months",
      price: "$29.99",
      period: "/3 months",
      description: "Best Value IPTV Plan – Most popular choice",
      featured: true,
      badge: "POPULAR",
      features: [
        "22,000+ Live Channels",
        "Premium Movies & Series",
        "HD & 4K Streaming",
        "Anti-freeze Technology",
        "Priority Support 24/7",
        "Works on All Devices",
        "Free Setup Guide",
      ],
    },
    {
      name: "Ultimate IPTV Plan – 12 Months Access",
      shortName: "Annual",
      price: "$79.99",
      period: "/year",
      description: "Annual IPTV Subscription – Save 55%",
      featured: false,
      badge: "BEST VALUE",
      features: [
        "22,000+ Live Channels",
        "Premium Movies & Series",
        "HD & 4K Streaming",
        "Anti-freeze Technology",
        "VIP Support 24/7",
        "Works on All Devices",
        "Free Setup & Installation",
        "Exclusive Content Access",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Buy IPTV Subscription <span className="text-gradient">Plans</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Flexible IPTV pricing for everyone. All plans include full access to 22,000+ channels in HD/4K quality.
          </p>
        </div>

        {/* Schema Markup for Pricing */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": plans.map((plan, idx) => ({
              "@type": "ListItem",
              "position": idx + 1,
              "item": {
                "@type": "Product",
                "name": plan.name,
                "description": `${plan.description}. Stream ${plan.features[0]}, ${plan.features[1]}, with ${plan.features[3]}.`,
                "brand": {
                  "@type": "Brand",
                  "name": "IPTVRESALE"
                },
                "offers": {
                  "@type": "Offer",
                  "url": "https://yourdomain.com/#pricing",
                  "priceCurrency": "USD",
                  "price": plan.price.replace('$', ''),
                  "availability": "https://schema.org/InStock",
                  "priceValidUntil": "2025-12-31"
                }
              }
            }))
          })}
        </script>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${
                plan.featured
                  ? "border-primary shadow-2xl shadow-primary/20 bg-gradient-to-br from-card to-card/80"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {plan.badge && (
                <div className="absolute top-4 right-4">
                  <Badge variant="default" className="bg-accent text-accent-foreground font-bold">
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className="space-y-4 pb-8">
                <CardTitle className="text-2xl">
                  <span className="sr-only">{plan.name}</span>
                  <span aria-hidden="true">{plan.shortName} Plan</span>
                </CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-gradient">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pb-8">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  variant={plan.featured ? "hero" : "default"}
                  size="lg"
                  className="w-full shadow-lg hover:shadow-xl transition-all"
                  onClick={() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Get Started Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center items-center gap-8 mt-16 pt-8 border-t border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Shield className="w-6 h-6 text-success" />
            <span className="font-semibold">SSL Secure Checkout</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Star className="w-6 h-6 text-accent" />
            <span className="font-semibold">Money-Back Guarantee</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Zap className="w-6 h-6 text-primary" />
            <span className="font-semibold">Instant Activation</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
