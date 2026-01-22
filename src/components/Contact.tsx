import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
            Ready to Get Help?
          </h2>
          
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Just send me an email describing what you need help with. 
            I'll get back to you with clear, friendly advice.
          </p>
          
          <Button variant="hero" size="lg" asChild>
            <a href="mailto:cleartech@vecturaone.com">
          <Mail className="mr-2 h-5 w-5" />
          cleartech@vecturaone.com
        </a>
      </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
