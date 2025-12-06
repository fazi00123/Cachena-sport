import { Instagram, Youtube, Play } from "lucide-react";

import media1 from "@/assets/media-1.jpg";
import media2 from "@/assets/media-2.jpg";
import media3 from "@/assets/media-3.jpg";
import media4 from "@/assets/media-4.jpg";
const SocialMedia = () => {
  const socialPosts = [
    {
      type: "video",
      image: media1,
      thumbnail: "media1",
      title: "Boxing Ring Installation",
      platform: "instagram"
    },
    {
      type: "image",
      image: media2,
      // thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop&crop=center",
      title: "Power Cage Setup",
      platform: "youtube"
    },
    {
      type: "video",
      image: media3,
      // thumbnail: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=400&fit=crop&crop=center",
      title: "Gym Transformation",
      platform: "instagram"
    },
    {
      type: "image",
      image: media4,
      // thumbnail: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=400&fit=crop&crop=center",
      title: "Behind the Scenes",
      platform: "youtube"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="md:text-4xl text-3xl xl:text-5xl font-bold mb-6">
            Folgen Sie uns auf <span className="text-primary">Social Media</span>
          </h2>
          <p className="2xl:text-xl md:text-base text-sm text-muted-foreground max-w-3xl mx-auto">
            Entdecken Sie unsere neuesten Projekte und Behind-the-Scenes Einblicke
          </p>
        </div>

        {/* Social Media Grid */}
       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
  {socialPosts.map((post, index) => (
    <a
      key={index}
      href="https://www.instagram.com/cachena_sport" // Replace with your Instagram profile URL
      target="_blank"
      rel="noopener noreferrer"
      className={`scroll-reveal stagger-${index + 1} group cursor-pointer`}
    >
      <div className="relative overflow-hidden rounded-xl bg-card aspect-square">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Instagram className="w-12 h-12 text-primary" />
        </div>

        {/* Instagram Icon (Top right) */}
        <div className="absolute top-3 right-3">
          <Instagram className="w-6 h-6 text-white drop-shadow-lg" />
        </div>
      </div>

      <p className="text-sm text-center mt-3 group-hover:text-primary transition-colors">
        {post.title}
      </p>
    </a>
  ))}
</div>


        {/* Social Links */}
        <div className="scroll-reveal stagger-5 text-center">
          <div className="flex justify-center space-x-6">
            <a 
              href="https://www.instagram.com/cachena_sport"
              className="flex items-center space-x-3 bg-card px-6 py-3 rounded-lg hover:bg-primary/10 transition-colors group"
            >
              <Instagram className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              <span className="font-medium">@cachenasport</span>
            </a>
            <a 
              href="https://www.instagram.com/cachena_sport"
              className="flex items-center space-x-3 bg-card px-6 py-3 rounded-lg hover:bg-primary/10 transition-colors group"
            >
              <Youtube className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              <span className="font-medium">Cachena Sport TV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;