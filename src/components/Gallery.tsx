import { useState } from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import project4 from "@/assets/project-4.jpg";
import project2 from "@/assets/hero-img.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/media-2.jpg";
import project7 from "@/assets/project-7.jpg";
import project8 from "@/assets/project-8.jpg";
import project9 from "@/assets/project-9.jpg";
import project10 from "@/assets/project-10.jpg";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Gallery = () => {
  const projects = [
    {
      id: 1,
      image: project4,
      title: "Boxringe",
      description: "Individuelle Boxringe – Maßanfertigung in Handarbeit Wir fertigen Boxringe aller Art nach den individuellen Wünschen unserer Kunden, mit größter Sorgfalt und Präzision. Jede Größe und jedes Design sind für uns umsetzbar – ob klein oder groß, wir passen uns Ihren Anforderungen an. Egal, was Sie sich vorstellen, wir setzen es für Sie um. Handwerkliche Qualität, die überzeugt."
},
    {
      id: 2,
      image: project2,
      title: "Octagons Cagewalls",
      description: "Individuelle Oktagons und Cagewalls – Maßgeschneidert nach Ihren WünschenWir bieten professionelle Oktagons und Cagewalls, die genau auf Ihre Anforderungen abgestimmt sind.Ob für Training, Wettkämpfe oder Events – bei uns bekommen Sie alles in höchster Qualität und maßgeschneidert"
},
    {
      id: 3,
      image: project5,
      title: "Boxringe Vermietung",
      description: "Zusätzlich bieten wir auf Wunsch individuell angefertigte Ringplanen, Ringseile, Ringecken und Werbebereiter – perfekt abgestimmt auf Deine Bedürfnisse. Mach Dein Event zu einem Highlight mit unserem maßgeschneiderten Service!"
    },
      {
      id: 4,
      image: project6,
      title: "UVM",
      description: "Personalisierte Sport- und Werbeausstattung nach Wunsch Wir bieten eine Vielzahl an personalisierten Produkten für Deine individuellen Bedürfnisse: Boxsäcke, maßgefertigt vollflächig bedruckt nach Deinen Vorgaben,  Logikpratzen, ebenfalls vollflächig bedruckt, ganz nach Deinem Wunsch, Werbetafeln, Crossfit-Anlagen und sonstige Werbemöglichkeiten "
    },
      {
      id: 5,
      image: project7,
      title: "Sitzbänke",
      description: "Sitzbänke nach Maß – Für das besondere UmkleidegefühlUnsere maßgefertigten Sitzbänke verleihen jedem Umkleideraum ein besonderes Ambiente. Lasse Deine Sitzbänke individuell von uns herstellen – aus hochwertigem Holz aus Deutschland. So kombinieren wir Stil, Komfort und Nachhaltigkeit für Deine perfekte Ausstattung."
    },
      {
      id: 6,
      image: project8,
      title: "Boxsack Halterungen",
      description: "Boxsackhalterungen – Stabil und Sicher Egal ob klassische Halterungen für dicke Wände oder komplexe Konstruktionen – wir finden die ideale Lösung für Deine Anforderungen. Unsere Boxsackhalterungen garantieren maximale Sicherheit und Stabilität, sodass Du Dich voll und ganz auf Dein Training konzentrieren kannst."
    },
    {
      id: 6,
      image: project9,
      title: "Wand- und Säulenpolsterungen",
      description: "Wand- und Säulenpolsterungen nach Maß Du hast viele Wände und suchst die perfekte Wandpolsterung? Wir bieten die beste Lösung für Wand- und Säulenabdeckungen. Unsere Polsterungen sind nicht nur funktional, sondern auch optisch anpassbar: Wir können sie in unendlichen Farben und Designs bedrucken, genau nach Deinen Vorstellungen. Du sorgst dabei nicht nur für ein ansprechendes Design, sondern auch für maximale Sicherheit in Deinen Räumen."
    },
       {
      id: 6,
      image: project10,
      title: "Warum Wir?",
      description: "Weil wir das richtige Know-how haben! Unser Geschäftsführer Amer Osmanhodzic blickt auf über 15 Jahre Kampfsporterfahrung zurück, in denen er zahlreiche Titel gewann – darunter die Europameisterschaft. Nach seiner erfolgreichen Karriere gründete er die CWS Fight Night und organisiert seitdem zahlreiche Events."
    }
  ];

  const CustomPrev = ({ onClick }: any) => (
    <button
      onClick={onClick}
      className="absolute left-0 z-10 p-2 bg-card rounded-full hover:bg-muted top-1/2 -translate-y-1/2"
    >
      <ChevronLeft className="w-6 h-6" />
    </button>
  );

  const CustomNext = ({ onClick }: any) => (
    <button
      onClick={onClick}
      className="absolute right-0 z-10 p-2 bg-card rounded-full hover:bg-muted top-1/2 -translate-y-1/2"
    >
      <ChevronRight className="w-6 h-6" />
    </button>
  );

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // or 2/3 for multi-view
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    prevArrow: <CustomPrev />,
    nextArrow: <CustomNext />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };

  return (
    <section className="py-20 bg-muted/30 relative">
      <div className="container mx-auto px-6">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="md:text-4xl text-3xl xl:text-5xl font-bold mb-6">
            Einblicke in unsere <span className="text-primary">Arbeit</span>
          </h2>
          <p className="2xl:text-xl md:text-base text-sm text-muted-foreground max-w-3xl mx-auto">
            Entdecken Sie unsere umgesetzten Projekte – von Power Cage Walls bis Boxsäcken. Jedes Projekt ist ein Unikat.
          </p>
        </div>

        <Slider {...sliderSettings}>
  {projects.map((project) => (
    <div key={project.id} className="px-4">
      <div className="overflow-hidden rounded-xl bg-card group cursor-pointer">
        <h3 className="text-lg font-bold my-3 text-center text-primary">{project.title}</h3>

        <img 
          src={project.image}
          alt={project.title}
          className="w-full h-64 object-obtain transition-transform duration-500 group-hover:scale-105"
        />

        <p className="text-sm text-muted-foreground mt-4 text-center px-2 py-2">
          {project.description}
        </p>
      </div>
    </div>
  ))}
</Slider>

      </div>
    </section>
  );
};

export default Gallery;
