import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Philosophy from "@/components/Philosophy";
import WhyUs from "@/components/WhyUs";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import SocialMedia from "@/components/SocialMedia";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <ScrollReveal />
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Philosophy />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <SocialMedia />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
