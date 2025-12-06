import { Button } from "@/components/ui/button";
import heroImage from "@/assets/project-2.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/95"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="scroll-reveal">
          <h1 className="text-3xl md:text-4xl xl:text-6xl 2xl:text-[70px] font-bold mb-6 mt-10 2xl:leading-[90px] xl:leading-[80px] ">
           <span className="block text-primary"> Cachena Sport</span> – Indoor-Sportstätten
            {/* <span className="block text-primary">mit Präzision</span> */}
            <span className="block text-xl 2xl:text-5xl xl:text-4xl font-light text-muted-foreground md:pt-4">mit Präzision und Leidenschaft</span>
          </h1>
        </div>
        
        <div className="scroll-reveal stagger-1">
          <p className="text-lg xl:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
            „Gesünder leben mit Sport."
            <span className="text-sm md:text-base 2xl:text-2xl 2xl:leading-10 font-medium block mt-2"> Erleben Sie individuelle Sportanlagen – geplant und gebaut mit echter Kampfsportleidenschaft.</span>
          </p>
        </div>
        
        <div className="scroll-reveal stagger-2">
          <Button 
            onClick={scrollToContact}
            className="btn-hero text-lg"
          >
            Jetzt Anfragen
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 scroll-reveal stagger-3">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;