import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "James M.",
      location: "United States",
      rating: 5,
      text: "Excellent quality and great customer service! Highly recommend it. The setup was easy and I'm very satisfied with the quality of channels.",
      date: "2 weeks ago"
    },
    {
      name: "Sarah L.",
      location: "United Kingdom",
      rating: 5,
      text: "Great, buying my IPTV subscription! Good quality and Great customer service! Fast activation and works perfectly on all my devices.",
      date: "1 month ago"
    },
    {
      name: "Mohammed K.",
      location: "Canada",
      rating: 5,
      text: "Everything is perfect! All good man. Thanks for your support and I am very satisfied with the quality of your IPTV service.",
      date: "3 weeks ago"
    },
    {
      name: "Carlos R.",
      location: "Spain",
      rating: 5,
      text: "Perfect. Loaded and movie menus showing. If there is any problem, please contact us at any time. An enjoyable watch!",
      date: "1 week ago"
    },
    {
      name: "Lisa T.",
      location: "Australia",
      rating: 5,
      text: "Highly recommend IPTV! Fast4K. Excellent quality and service. Very helpful and made the set up and installation simple and easy.",
      date: "2 months ago"
    },
    {
      name: "Ahmed S.",
      location: "UAE",
      rating: 5,
      text: "I am glad I am using your service. Excellent quality and great assistance. Thank you for your review and support!",
      date: "3 weeks ago"
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-accent text-accent" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Comments from our <span className="text-gradient">clients</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers streaming IPTV worldwide
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className="relative overflow-hidden border-border hover:border-primary/50 transition-all hover:scale-105 bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="p-6 space-y-4">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-primary/20" />
                
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-sm text-muted-foreground leading-relaxed min-h-[80px]">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  <p className="text-xs text-muted-foreground mt-1">{testimonial.date}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">4.9/5</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">10K+</div>
              <div className="text-sm text-muted-foreground">Satisfied Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">28K+</div>
              <div className="text-sm text-muted-foreground">Global Channels</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient mb-2">70K+</div>
              <div className="text-sm text-muted-foreground">Movies & TV Shows</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
