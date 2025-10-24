import React from 'react';
import { Card, CardContent } from './ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

const testimonials = [
  {
    quote: "Ranked IPTV has transformed my entertainment experience. The channel selection is incredible, and the streaming quality is consistently excellent. Highly recommended!",
    author: "Sarah M.",
    location: "New York, USA",
  },
  {
    quote: "I've tried several IPTV providers, and Ranked IPTV stands out. Their anti-freeze servers truly deliver on their promise, and the 24/7 support is a lifesaver.",
    author: "David L.",
    location: "London, UK",
  },
  {
    quote: "The VOD library is massive! I can always find something new to watch, from the latest movies to classic series. It's like having multiple streaming services in one.",
    author: "Jessica P.",
    location: "Toronto, Canada",
  },
  {
    quote: "Finally, an IPTV service that just works. Easy setup, great pricing, and reliable service. I'm a very happy customer!",
    author: "Michael R.",
    location: "Sydney, Australia",
  },
];

const TestimonialsCarousel: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-accent">What Our Customers Say</h2>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="bg-gray-800 border-gray-700 shadow-lg h-full flex flex-col justify-between">
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                      <p className="text-lg italic text-gray-300 mb-4">"{testimonial.quote}"</p>
                      <p className="text-accent font-semibold text-md">{testimonial.author}</p>
                      <p className="text-gray-400 text-sm">{testimonial.location}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;