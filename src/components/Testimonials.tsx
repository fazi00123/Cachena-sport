import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Marcus Weber",
      company: "FitBox München",
      text: "Cachena Sport hat unseren Traum vom perfekten Boxing Gym wahr gemacht. Die Qualität der Arbeit und Beratung war außergewöhnlich.",
      rating: 5,
      avatar: "MW",
      position: "Geschäftsführer"
    },
    {
      name: "Sarah Köhler", 
      company: "PowerGym Berlin",
      text: "Von der Planung bis zur Installation – alles perfekt umgesetzt. Unsere Mitglieder sind begeistert von der neuen Power Cage Anlage.",
      rating: 5,
      avatar: "SK",
      position: "Studio Leiterin"
    },
    {
      name: "Thomas Müller",
      company: "Athletik Studio Hamburg", 
      text: "Professionelle Beratung, termingerechte Umsetzung und erstklassige Qualität. Genau so stellt man sich einen Partner vor.",
      rating: 5,
      avatar: "TM",
      position: "Inhaber"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="md:text-4xl text-3xl xl:text-5xl font-bold mb-6">
            Was unsere <span className="text-primary">Kunden</span> sagen
          </h2>
          <p className="2xl:text-xl md:text-base text-sm text-muted-foreground max-w-2xl mx-auto">
            Vertrauen Sie auf die Erfahrungen unserer zufriedenen Kunden
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Modern card layout */}
          <div className="relative">
            <div className="bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm border border-border/50 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
              {/* Decorative elements */}
              <div className="absolute top-8 left-8 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Quote className="w-8 h-8 text-primary" />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-2xl"></div>
              
              <div className="relative z-10 pt-8">
                {/* Stars */}
                <div className="flex justify-center mb-8">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-7 h-7 text-primary fill-current mx-1 animate-pulse" 
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-lg lg:text-3xl text-center mb-10 leading-relaxed font-medium italic">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                {/* Author section with avatar */}
                <div className="flex items-center justify-center space-x-6">
                  {/* Avatar */}
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg">
                    {testimonials[currentTestimonial].avatar}
                  </div>
                  
                  {/* Author info */}
                  <div className="text-left">
                    <h4 className="font-bold text-xl mb-1">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-primary font-semibold">
                      {testimonials[currentTestimonial].position}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {testimonials[currentTestimonial].company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-center items-center mt-12 space-x-6">
                <button
                  onClick={prevTestimonial}
                  className="w-12 h-12 bg-gradient-to-br from-muted to-muted/50 rounded-full hover:from-primary hover:to-primary/80 hover:text-primary-foreground transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl group"
                >
                  <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </button>

                {/* Modern dots */}
                <div className="flex space-x-3">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`relative overflow-hidden transition-all duration-300 ${
                        index === currentTestimonial 
                          ? 'w-12 h-4 bg-primary rounded-full' 
                          : 'w-4 h-4 bg-muted-foreground/30 rounded-full hover:bg-muted-foreground/50'
                      }`}
                    >
                      {index === currentTestimonial && (
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-foreground/20 to-transparent animate-pulse"></div>
                      )}
                    </button>
                  ))}
                </div>

                <button
                  onClick={nextTestimonial}
                  className="w-12 h-12 bg-gradient-to-br from-muted to-muted/50 rounded-full hover:from-primary hover:to-primary/80 hover:text-primary-foreground transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl group"
                >
                  <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;