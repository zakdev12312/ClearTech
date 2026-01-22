const About = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6">
            What is ClearTech?
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Technology should make life easier, not more confusing. I started ClearTech 
            to provide patient, friendly help for anyone who finds everyday tech a bit overwhelming.
          </p>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Whether you need help setting up a new phone, understanding an app, or just 
            want clear advice on what to buy — I'm here to explain things in plain English, 
            at your pace, without any pressure.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
