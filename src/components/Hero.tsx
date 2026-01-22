import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-glow overflow-hidden">
      <div className="container relative z-10 text-center px-4 py-20">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-fade-up">
          <span className="text-gradient">ClearTech</span>
        </h1>
        
        <p className="mt-6 text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-fade-up-delay-1">
          Clear, simple help with everyday tech.
        </p>
        
        <p className="mt-4 text-base sm:text-lg text-muted-foreground/80 max-w-xl mx-auto animate-fade-up-delay-2">
          I help people feel confident with their phones, tablets, apps, and more — 
          without the jargon or judgment.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up-delay-3">
          <Button variant="hero" size="lg" asChild>
            <a href="mailto:cleartech@vecturaone.com">
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </a>
          </Button>
          <Button variant="hero-outline" size="lg" asChild>
            <a href="#services">
              Learn More
            </a>
          </Button>
        </div>
      </div>
      
      {/* Subtle decorative element */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>
    </section>
  );
};

export default Hero;
