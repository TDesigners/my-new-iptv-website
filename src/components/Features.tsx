import { ShoppingBag, MessageCircle, Monitor, Shield, Zap, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Features = () => {
  const steps = [
    {
      number: "1",
      icon: <ShoppingBag className="w-12 h-12" />,
      title: "TO ORDER",
      description: "You will receive your login credentials by email within 5 minutes.",
    },
    {
      number: "2",
      icon: <MessageCircle className="w-12 h-12" />,
      title: "INSTALL",
      description: 'Install the Stream IPTV Player, IPTV Smarters, XC IPTV, or Tivimate app and enter your credentials.',
    },
    {
      number: "3",
      icon: <Monitor className="w-12 h-12" />,
      title: "WATCH",
      description: "Start watching thousands of TV channels, movies, and series on unlimited VOD+.",
    },
  ];

  const features = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Access TV channels from all countries",
      description: "Access a wide range of television channels covering the entire world, including France, Belgium, Switzerland, Luxembourg, Germany, the United Kingdom, the United States, Canada, Spain, Portugal, Poland, Italy, the Netherlands, the former Yugoslavia countries, India, Arab countries, Turkey, and many more.",
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "High Quality HEVC/HD/FHD/4K/8K",
      description: "Dive into a high-quality viewing experience with resolutions ranging from Standard Definition (SD), HEVC, HD, Full HD, 4K to 8K. We offer a 7-day satisfaction guarantee if you are not satisfied with our IPTV service.",
    },
  ];

  const whyChoose = [
    {
      icon: <Shield className="w-10 h-10" />,
      title: "SATISFIED OR REFUNDED",
      description: "Your peace of mind, guaranteed. If you are not satisfied, we will refund you.",
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "INSTANT INSTALLATION",
      description: "Once your order is placed, your links and credentials will be sent to your email inbox.",
    },
    {
      icon: <Monitor className="w-10 h-10" />,
      title: "ALL DEVICES COVERED",
      description: "We want to ensure that we cover all your favorite devices.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background/50 to-background">
      <div className="container mx-auto max-w-6xl">
        {/* How It Works */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            How does it <span className="text-gradient">work?</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {steps.map((step, idx) => (
            <Card
              key={idx}
              className="relative border-2 border-primary/30 hover:border-primary transition-all bg-card/50 backdrop-blur-sm group hover:scale-105"
            >
              <CardContent className="p-8 text-center space-y-4">
                <div className="flex justify-center text-primary group-hover:text-accent transition-colors">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold">
                  {step.number}. {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              className="border-2 border-primary/20 hover:border-primary/50 transition-all bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-primary">{feature.icon}</div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Why Choose <span className="text-gradient">Us?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {whyChoose.map((item, idx) => (
            <Card
              key={idx}
              className="border-2 border-primary/30 hover:border-primary transition-all bg-card/50 backdrop-blur-sm group hover:scale-105"
            >
              <CardContent className="p-8 text-center space-y-4">
                <div className="flex justify-center text-primary group-hover:text-accent transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold uppercase">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
