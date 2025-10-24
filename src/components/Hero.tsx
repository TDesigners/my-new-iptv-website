import { Button } from "@/components/ui/button";
import { Play, CheckCircle2 } from "lucide-react";
import heroImage from "@/assets/hero-iptv.jpg";

const Hero = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        role="img"
        aria-label="IPTV streaming service background showing entertainment channels and devices"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Best IPTV Service for{" "}
            <span className="text-gradient glow-primary">Unlimited Entertainment</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            <span className="text-accent font-semibold">IPTVRESALE</span> Brings You{" "}
            <span className="text-primary font-semibold">22,000+ Channels</span> Instantly
          </p>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Access live sports, movies, and TV shows with{" "}
            <span className="text-success">99.9% uptime</span> and crystal-clear HD streaming
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              variant="hero" 
              className="text-lg px-8 py-6 w-full sm:w-auto shadow-2xl shadow-primary/50 hover:shadow-primary/70 transition-all"
              onClick={scrollToPricing}
            >
              Get Started Now
              <Play className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 w-full sm:w-auto backdrop-blur-sm border-2"
              onClick={scrollToPricing}
            >
              View Plans
            </Button>
          </div>

          {/* Trust Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
            {[
              { icon: <CheckCircle2 className="w-6 h-6 text-success" />, text: "24/7 Support" },
              { icon: <CheckCircle2 className="w-6 h-6 text-success" />, text: "Fast Activation" },
              { icon: <CheckCircle2 className="w-6 h-6 text-success" />, text: "All Devices" },
            ].map((item, idx) => (
              <div 
                key={idx}
                className="flex items-center justify-center gap-3 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all"
              >
                {item.icon}
                <span className="font-semibold">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
