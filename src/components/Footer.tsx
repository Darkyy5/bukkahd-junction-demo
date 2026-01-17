import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const phoneNumber = "+916395806202";

  return (
    <footer className="bg-foreground text-primary-foreground py-10">
      <div className="container-narrow px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl font-bold mb-1">
              BUKKHAD JUNCTION
            </h3>
            <p className="text-primary-foreground/70 text-sm">
              Great Food. Big Hunger.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full"
          >
            <a href={`tel:${phoneNumber}`} className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </Button>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Bukkhad Junction. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
