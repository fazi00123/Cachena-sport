import { Trophy, Wrench, Star } from "lucide-react";

const WhyUs = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "Über 35 Kickboxkämpfe",
      description: "Mehrere Europameistertitel"
    },
    {
      icon: Wrench,
      title: "15+ Jahre Erfahrung",
      description: "Als Metallbauer"
    },
    {
      icon: Star,
      title: "100% Kontrolle",
      description: "Produktion in eigener Werkstatt – 0% Massenware"
    }
  ];

  return (
    <section id="WhyUs" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="md:text-4xl text-3xl  xl:text-5xl leading-[45px] md:leading-[50px] xl:leading-[65px] font-bold mb-6">
            Warum <span className="text-primary">Cachena Sport</span>? Weil wir wissen, worauf es ankommt.
          </h2>
          <p className="2xl:text-xl md:text-base text-sm text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Amer Osmanhodzic vereint sportliche Spitzenleistung mit handwerklicher Präzision – 
            als Kickbox-Champion und erfahrener Metallbauer bringt er beides zusammen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div 
                key={index}
                className={`scroll-reveal stagger-${index + 1} text-center group`}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{achievement.title}</h3>
                <p className="text-muted-foreground">{achievement.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center scroll-reveal stagger-4">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-300">
            Mehr über unsere Geschichte
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;