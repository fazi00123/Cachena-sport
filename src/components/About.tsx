import { Award, Users, Wrench, MapPin } from "lucide-react";

const About = () => {
  const badges = [
    { icon: MapPin, text: "Made in Germany" },
    { icon: Award, text: "+15 Jahre Erfahrung" },
    { icon: Users, text: "500+ Projekte" },
    { icon: Wrench, text: "Erstklassige Handarbeit" }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold mb-6">
            Ihr Partner für den <span className="text-primary">Indoor-Sportstättenbau</span>
          </h2>
          <p className="2xl:text-xl text-sm md:text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Wir sind spezialisiert auf die Planung, Errichtung und Wartung von Indoor-Sportstätten.
            Unser Fokus liegt auf Boxringen, Sportstudios, Power-Cage-Strukturen und funktionalen Trainingsflächen.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div 
                key={index}
                className={`scroll-reveal stagger-${index + 1} text-center group`}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <p className="font-medium text-sm">{badge.text}</p>
              </div>
            );
          })}
        </div>

        <div className="scroll-reveal stagger-4 bg-card rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-primary">Unser Versprechen</h3>
          <p className="md:text-base text-sm 2xl:text-lg font-semibold leading-relaxed max-w-4xl mx-auto">
            Mit Leidenschaft für den Kampfsport und handwerklicher Präzision schaffen wir Trainingsumgebungen, die nicht nur funktionieren, sondern begeistern.
 Cachena Sport steht für Qualität aus eigener Fertigung, ehrliches Handwerk und Lösungen, die perfekt auf Ihre Bedürfnisse zugeschnitten sind – von der Planung bis zur Wartung.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;