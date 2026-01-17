import { UtensilsCrossed, Coffee, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const menuCategories = [
  {
    icon: Flame,
    title: "North Indian",
    description: "Authentic curries, tandoori specialties, biryanis, and freshly baked rotis & naans",
  },
  {
    icon: UtensilsCrossed,
    title: "Fast Food",
    description: "Quick bites including momos, rolls, burgers, and Indo-Chinese favorites",
  },
  {
    icon: Coffee,
    title: "Beverages",
    description: "Refreshing lassis, fresh juices, chai, and cold drinks",
  },
];

const MenuSection = () => {
  return (
    <section id="menu" className="section-padding bg-card">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">Our Menu</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="text-body">Explore our delicious offerings</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {menuCategories.map((category, index) => (
            <Card
              key={index}
              className="bg-background border-border hover:border-secondary transition-colors duration-300"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <category.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {category.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {category.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-muted-foreground italic">
          Full menu available at the restaurant
        </p>
      </div>
    </section>
  );
};

export default MenuSection;
