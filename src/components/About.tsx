import { Globe, Users, Shield, Tv } from "lucide-react";

const About = () => {
  const stats = [
    { icon: <Globe className="w-8 h-8" />, value: "150+", label: "Countries Served" },
    { icon: <Users className="w-8 h-8" />, value: "50K+", label: "Happy Customers" },
    { icon: <Tv className="w-8 h-8" />, value: "22K+", label: "Live Channels" },
    { icon: <Shield className="w-8 h-8" />, value: "99.9%", label: "Uptime" },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-background/50 to-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-gradient">IPTVRESALE</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At IPTVRESALE, we believe everyone deserves premium entertainment without limits. 
            Our mission is to deliver the best IPTV experience with unmatched stability, 
            crystal-clear HD quality, and affordable pricing.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all text-center space-y-3 group hover:scale-105"
            >
              <div className="flex justify-center text-primary group-hover:text-accent transition-colors">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-8">
          <article className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all space-y-4">
            <h3 className="text-2xl font-bold text-primary">Our Promise to You</h3>
            <p className="text-muted-foreground leading-relaxed">
              We serve thousands of users globally, providing uninterrupted access to premium content. 
              Our infrastructure is built for reliability, ensuring you never miss a moment of your 
              favorite shows, sports, or movies. 99.9% uptime guaranteed.
            </p>
          </article>
          
          <article className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all space-y-4">
            <h3 className="text-2xl font-bold text-accent">Why Choose IPTVRESALE?</h3>
            <p className="text-muted-foreground leading-relaxed">
              With years of experience in IPTV services, we've perfected our platform to offer 
              seamless streaming across all devices. Our dedicated support team is available 24/7 
              to ensure your entertainment never stops. Works on Smart TV, Android, iOS, Firestick, and more.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
