import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-food.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Delicious Indian cuisine spread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-foreground/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 tracking-tight">
          BUKKHAD JUNCTION
        </h1>
        <p className="font-display text-xl md:text-2xl lg:text-3xl text-saffron font-semibold mb-6">
          Great Food. Big Hunger.
        </p>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-lg mx-auto">
          Delicious food served fresh in Haldaur
        </p>
        <Button
          asChild
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-lg"
        >
          <a href="tel:+916395806202" className="flex items-center gap-3">
            <Phone className="w-5 h-5" />
            Call Now
          </a>
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
