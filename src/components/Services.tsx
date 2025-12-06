import { Target, Dumbbell, Building, Shield, Settings, Award } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Target,
      title: "Informationsgespräch",
      description: "Wir lernen Sie und Ihre Wünsche kennen."
    },
    {
      icon: Dumbbell,
      title: "Beratung und Situationsanalyse",
      description: "Detaillierte Analyse Ihrer Räumlichkeiten und Anforderungen."
    },
    {
      icon: Building,
      title: "Festlegung der individuellen Sportstätte",
      description: "Gemeinsame Planung Ihrer maßgeschneiderten Lösung."
    },
    {
      icon: Shield,
      title: "Produktion und Beschaffung",
      description: "Herstellung in unserer eigenen Werkstatt."
    },
    {
      icon: Settings,
      title: "Aufbau und Montage",
      description: "Professionelle Installation vor Ort."
    },
    {
      icon: Award,
      title: "Abnahme und Wartung",
      description: "Qualitätskontrolle und langfristige Betreuung."
    }
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-3xl md:text-4xl md:leading-[50px] xl:text-5xl font-bold mb-6">
            Unsere <span className="text-primary">Leistungen</span> – Von der Idee bis zur Umsetzung
          </h2>
          <p className="2xl:text-xl md:text-base text-sm text-muted-foreground max-w-3xl mx-auto">
            Unser bewährter Ablaufprozess für Ihren Erfolg
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className={`relative overflow-hidden bg-gradient-to-br from-card via-card to-card/50 border border-border/50 rounded-2xl p-8 group cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 scroll-reveal stagger-${index + 1}`}
              >
                {/* Background gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Number badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm border border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  {index + 1}
                </div>
                
                {/* Icon container */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center group-hover:from-primary group-hover:to-primary/80 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  {/* Glow effect */}
                  <div className="absolute inset-0 w-16 h-16 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{service.description}</p>
                </div>
                
                {/* Bottom border effect */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center scroll-reveal stagger-7">
          <button className="relative overflow-hidden bg-primary text-primary-foreground px-10 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 group">
            <span className="relative z-10">Jetzt mehr erfahren</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-foreground/20 to-transparent transform translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;