import { Card, CardContent } from "@/components/ui/card";
import { Trophy } from "lucide-react";

const SportsShowcase = () => {
  const sports = [
    {
      name: "NHL",
      description: "Watch all NHL games live with premium quality",
    },
    {
      name: "Serie A",
      description: "Italian football league with all matches",
    },
    {
      name: "MLS",
      description: "Major League Soccer live coverage",
    },
    {
      name: "Premier League",
      description: "English Premier League all matches live",
    },
    {
      name: "NBA",
      description: "Every NBA game in crystal clear HD/4K",
    },
    {
      name: "UFC/PPV",
      description: "All UFC events and PPV content included",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex justify-center mb-4">
            <Trophy className="w-16 h-16 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Enjoy unlimited streaming of <span className="text-gradient">live matches</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Access all major sports leagues, PPV events, and live matches in HD/4K quality
          </p>
        </div>

        {/* Sports Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {sports.map((sport, idx) => (
            <Card
              key={idx}
              className="group relative overflow-hidden border-2 border-primary/30 hover:border-primary transition-all bg-gradient-to-br from-card to-card/50 backdrop-blur-sm hover:scale-105"
            >
              <CardContent className="p-8 text-center space-y-3">
                <div className="text-3xl font-bold text-gradient group-hover:scale-110 transition-transform">
                  {sport.name}
                </div>
                <p className="text-sm text-muted-foreground">
                  {sport.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 p-8 rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm text-center">
          <p className="text-lg text-muted-foreground">
            <span className="text-primary font-semibold">Plus:</span> Formula 1, Tennis Grand Slams, 
            Boxing, NFL, MLB, La Liga, Bundesliga, Ligue 1, Champions League, and many more sports channels!
          </p>
        </div>
      </div>
    </section>
  );
};

export default SportsShowcase;
