const Philosophy = () => {
  const values = [
    {
      letter: "P",
      title: "Partnerdenken",
      description: "Wir begegnen uns auf Augenhöhe, verfolgen gemeinsame Ziele und finden Lösungen, die beide Seiten zufriedenstellen."
    },
    {
      letter: "R", 
      title: "Realistisch",
      description: "Unsere Ziele und Umsetzungen sind immer machbar, transparent und frei von unrealistischen Erwartungen"
    },
    {
      letter: "I",
      title: "Innovationsfreundlich", 
      description: "Wir kombinieren bewährte Methoden mit neuen, kreativen Lösungen – flexibel und individuell auf jede Situation angepasst."
    },
    {
      letter: "Z",
      title: "Zuverlässigkeit",
      description: "Wir stehen für Termintreue, Qualitätssicherung und Budgeteinhaltung – verbindlich und messbar."
    },
    {
      letter: "E",
      title: "Engagement",
      description: "Mit Leidenschaft, Einsatz und echtem Antrieb bringen wir jede Anlage mit sichtbarem Engagement zum Erfolg."
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold mb-6">
            Unsere <span className="text-primary">Philosophie</span> – P-R-I-Z-E
          </h2>
          <p className="2xl:text-xl md:text-base text-sm text-muted-foreground max-w-3xl mx-auto">
            Von nichts kommt nichts – unser Erfolg basiert auf klaren Werten.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {values.map((value, index) => (
            <div 
              key={index}
              className={`text-center scroll-reveal stagger-${index + 1}`}
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-primary rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-primary-foreground">{value.letter}</span>
              </div>
              <h3 className="text-lg font-bold mb-3">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="scroll-reveal stagger-6 bg-card rounded-2xl p-8 md:p-12 text-center">
          <blockquote className="md:text-2xl text-lg xl:text-3xl font-bold text-primary">
            "Sie spüren unsere P-R-I-Z-E in all unseren Handlungen."
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;