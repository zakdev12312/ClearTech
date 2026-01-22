import { MessageCircle, HelpCircle, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    step: "1",
    title: "Get in Touch",
    description: "Send me an email explaining what you need help with. No tech speak required.",
  },
  {
    icon: HelpCircle,
    step: "2",
    title: "I Explain the Options",
    description: "I'll get back to you with clear, simple advice tailored to your situation.",
  },
  {
    icon: CheckCircle,
    step: "3",
    title: "Problem Solved",
    description: "Whether it's a quick answer or step-by-step guidance, I'll help you get sorted.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container px-4">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Getting help is simple. No complicated forms or confusing processes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-border" />
              )}
              
              <div className="relative z-10 w-16 h-16 rounded-full bg-surface-elevated border border-border flex items-center justify-center mx-auto mb-5">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              
              <span className="inline-block text-xs font-medium text-primary/70 uppercase tracking-wider mb-2">
                Step {step.step}
              </span>
              
              <h3 className="text-lg font-medium mb-2">{step.title}</h3>
              
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
