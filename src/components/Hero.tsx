import { goTo } from "@/whatsapp";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-travel.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Beautiful travel destination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-6 animate-fade-in-up">
            Start Your Journey{" "}
            <span className="text-heritage">Smile</span>{" "}
            with Us
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in-up [animation-delay:200ms] opacity-0 [animation-fill-mode:forwards]">
            Discover incredible destinations and create unforgettable memories with our expertly crafted travel experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up [animation-delay:400ms] opacity-0 [animation-fill-mode:forwards]">
            <Button size="lg" onClick={() => goTo("destinations")} className="gradient-accent hover:opacity-90 transition-all transform hover:scale-105 text-lg px-8 py-6">
              Start Your Adventure
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" onClick={() => goTo("about")} 
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm text-lg px-8 py-6"
            >
              <Play className="mr-2 w-5 h-5" />
              Our Story
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 animate-fade-in [animation-delay:600ms] opacity-0 [animation-fill-mode:forwards]">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-heritage mb-2">500+</div>
              <div className="text-white/80 text-sm md:text-base">Happy Travelers</div>
            </div>
            <div className="text-center border-l border-r border-white/20">
              <div className="text-3xl md:text-4xl font-bold text-heritage mb-2">50+</div>
              <div className="text-white/80 text-sm md:text-base">Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-heritage mb-2">5+</div>
              <div className="text-white/80 text-sm md:text-base">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;