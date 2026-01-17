import { Leaf, IndianRupee, Users } from "lucide-react";

const reasons = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source the finest ingredients daily to ensure every meal is fresh and flavorful.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Prices",
    description: "Enjoy delicious food without burning a hole in your pocket. Quality at the right price.",
  },
  {
    icon: Users,
    title: "Family-Friendly",
    description: "A warm, welcoming space perfect for family gatherings and celebrations.",
  },
];

const WhyChooseSection = () => {
  return (
    <section id="why-us" className="section-padding bg-primary text-primary-foreground">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
            Why Choose Us?
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <reason.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                {reason.title}
              </h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
