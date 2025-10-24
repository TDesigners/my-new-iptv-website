import { X, Flame } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const PromoBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    // Show banner after 3 seconds
    const timer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Countdown timer
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 max-w-2xl w-full mx-4 animate-fade-in">
      <div className="relative bg-gradient-to-r from-accent via-primary to-accent p-[2px] rounded-lg shadow-2xl">
        <div className="bg-background rounded-lg p-6">
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Flame className="w-6 h-6 text-accent animate-pulse" />
              <h3 className="text-2xl font-bold text-gradient">
                LIMITED TIME OFFER
              </h3>
              <Flame className="w-6 h-6 text-accent animate-pulse" />
            </div>

            <p className="text-xl font-semibold">
              Get <span className="text-accent">10% OFF</span> on All Plans Today!
            </p>

            <div className="flex justify-center gap-4 text-center">
              <div className="bg-card p-3 rounded-lg min-w-[70px]">
                <div className="text-2xl font-bold text-primary">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs text-muted-foreground">Hours</div>
              </div>
              <div className="bg-card p-3 rounded-lg min-w-[70px]">
                <div className="text-2xl font-bold text-primary">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs text-muted-foreground">Minutes</div>
              </div>
              <div className="bg-card p-3 rounded-lg min-w-[70px]">
                <div className="text-2xl font-bold text-primary">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs text-muted-foreground">Seconds</div>
              </div>
            </div>

            <Button
              variant="hero"
              size="lg"
              className="w-full sm:w-auto"
              onClick={scrollToPricing}
            >
              Claim Your Discount Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoBanner;
