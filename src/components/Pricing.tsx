import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    price: "£5",
    title: "Quick Question",
    description: "A simple, single question answered clearly.",
    features: [
      "One question via email",
      "Clear, jargon-free answer",
      "Usually replied within 24h",
    ],
  },
  {
    price: "£10",
    title: "Detailed Help",
    description: "Step-by-step guidance for a specific issue.",
    features: [
      "In-depth email support",
      "Follow-up questions included",
      "Screenshots or guides if needed",
    ],
    popular: true,
  },
  {
    price: "£15",
    title: "Full Session",
    description: "Extended support for more complex problems.",
    features: [
      "Multiple related questions",
      "Setup assistance included",
      "Recommendations tailored to you",
    ],
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-surface/50">
      <div className="container px-4">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
            Simple, Fair Pricing
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            No subscriptions, no hidden costs. Just straightforward help when you need it.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`relative p-6 rounded-xl bg-card border transition-all duration-300 hover:-translate-y-1 ${
                plan.popular 
                  ? "border-primary/50 shadow-lg shadow-primary/10" 
                  : "border-border hover:border-primary/30"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                  Most Popular
                </span>
              )}
              
              <div className="text-center mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <h3 className="text-lg font-medium mt-2">{plan.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.description}
                </p>
              </div>
              
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button
                variant={plan.popular ? "hero" : "outline"}
                className="w-full"
                asChild
              >
                <a href="mailto:cleartech@vecturaone.com?subject=Interested in {plan.title}">
                  Get Started
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
