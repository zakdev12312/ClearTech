import { Smartphone, AppWindow, Settings, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Phones & Tablets",
    description: "Help with iPhones, Android devices, and tablets. From basics to troubleshooting.",
  },
  {
    icon: AppWindow,
    title: "Apps & Accounts",
    description: "Setting up email, social media, banking apps, and managing your online accounts safely.",
  },
  {
    icon: Settings,
    title: "Setup & Troubleshooting",
    description: "Getting new devices working, connecting to Wi-Fi, and fixing common problems.",
  },
  {
    icon: Lightbulb,
    title: "Tech Recommendations",
    description: "Honest, simple advice on what to buy based on your actual needs — not the newest or priciest.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-surface/50">
      <div className="container px-4">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
            How I Can Help
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            I focus on the tech that matters most in your daily life.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
