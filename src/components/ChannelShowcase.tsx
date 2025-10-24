import { Card, CardContent } from "@/components/ui/card";
import { Tv2, Globe2, Film, Gamepad2 } from "lucide-react";

const ChannelShowcase = () => {
  const categories = [
    {
      icon: <Tv2 className="w-10 h-10" />,
      title: "Live Sports",
      channels: ["ESPN", "Sky Sports", "BeIN Sports", "DAZN", "NFL Network", "NBA TV"],
      color: "from-red-500/20 to-orange-500/20",
      borderColor: "border-red-500/40",
    },
    {
      icon: <Film className="w-10 h-10" />,
      title: "Movies & Series",
      channels: ["HBO", "Netflix Content", "Disney+", "Paramount", "AMC", "Showtime"],
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/40",
    },
    {
      icon: <Globe2 className="w-10 h-10" />,
      title: "International",
      channels: ["BBC", "CNN", "Al Jazeera", "France 24", "DW", "RT"],
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/40",
    },
    {
      icon: <Gamepad2 className="w-10 h-10" />,
      title: "Entertainment",
      channels: ["MTV", "Comedy Central", "Discovery", "National Geographic", "History", "TLC"],
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/40",
    },
  ];

  const countries = [
    "USA", "UK", "Canada", "France", "Germany", "Spain", "Italy", "Portugal",
    "Netherlands", "Belgium", "Switzerland", "Sweden", "Norway", "Denmark",
    "Poland", "Turkey", "India", "Brazil", "Argentina", "Mexico", "UAE", "Australia"
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background/50 to-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Channel <span className="text-gradient">Categories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Access 22,000+ premium channels across all categories and countries
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {categories.map((category, idx) => (
            <Card
              key={idx}
              className={`border-2 ${category.borderColor} hover:scale-105 transition-all bg-gradient-to-br ${category.color} backdrop-blur-sm group`}
            >
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-primary group-hover:text-accent transition-colors">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.channels.map((channel, cidx) => (
                    <span
                      key={cidx}
                      className="px-3 py-1 rounded-full bg-card/80 backdrop-blur-sm text-sm border border-border hover:border-primary/50 transition-colors"
                    >
                      {channel}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Countries Section */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-6">
            Available in <span className="text-gradient">150+ Countries</span>
          </h3>
        </div>

        <div className="p-8 rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm">
          <div className="flex flex-wrap justify-center gap-3">
            {countries.map((country, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-lg bg-gradient-to-br from-secondary to-secondary/50 text-sm font-medium border border-border hover:border-primary/50 hover:scale-105 transition-all cursor-default"
              >
                {country}
              </span>
            ))}
            <span className="px-4 py-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 text-sm font-bold border-2 border-primary/50 animate-pulse">
              + Many More
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChannelShowcase;
