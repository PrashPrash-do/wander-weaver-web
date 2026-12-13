import { bookOnWhatsApp } from "@/whatsapp";
import { useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="relative z-50">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 86606 66855</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>naveen@nktoursandtravells.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Feeling Happy to Drive for You</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-card shadow-soft border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-lg flex items-center justify-center">
                <div className="text-primary font-bold text-lg">🚗</div>
              </div>
              <div className="ml-3 text-sm">
                <div className="font-semibold text-foreground">SUMANTH CAR RENTALS</div>
                <div className="text-xs text-muted-foreground">From Keys to Comfort - We've Got You</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-foreground hover:text-primary transition-colors font-medium">
                Home
              </a>
              <a href="#destinations" className="text-foreground hover:text-primary transition-colors font-medium">
                Destinations
              </a>
              <a href="#services" className="text-foreground hover:text-primary transition-colors font-medium">
                Services
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium">
                About
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium">
                Contact
              </a>
              <Button onClick={() => bookOnWhatsApp()} className="gradient-accent hover:opacity-90 transition-opacity">
                Book Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-4 py-6 space-y-4">
              <a href="#home" className="block text-foreground hover:text-primary transition-colors font-medium">
                Home
              </a>
              <a href="#destinations" className="block text-foreground hover:text-primary transition-colors font-medium">
                Destinations
              </a>
              <a href="#services" className="block text-foreground hover:text-primary transition-colors font-medium">
                Services
              </a>
              <a href="#about" className="block text-foreground hover:text-primary transition-colors font-medium">
                About
              </a>
              <a href="#contact" className="block text-foreground hover:text-primary transition-colors font-medium">
                Contact
              </a>
              <Button onClick={() => bookOnWhatsApp()} className="w-full gradient-accent hover:opacity-90 transition-opacity">
                Book Now
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;