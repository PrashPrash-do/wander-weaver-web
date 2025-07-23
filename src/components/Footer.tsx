import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-lg flex items-center justify-center">
                  <div className="text-primary font-bold text-lg">🚗</div>
                </div>
                <div className="ml-3 text-sm">
                  <div className="font-semibold">SUMANTH CAR RENTALS</div>
                  <div className="text-xs text-primary-foreground/80">From Keys to Comfort - We've Got You</div>
                </div>
              </div>
              <p className="text-primary-foreground/80 leading-relaxed">
                Creating unforgettable travel experiences with personalized service, 
                authentic destinations, and memories that last a lifetime.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-heritage transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-heritage transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-heritage transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-heritage transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-primary-foreground/80 hover:text-heritage transition-colors">Home</a></li>
              <li><a href="#destinations" className="text-primary-foreground/80 hover:text-heritage transition-colors">Destinations</a></li>
              <li><a href="#services" className="text-primary-foreground/80 hover:text-heritage transition-colors">Services</a></li>
              <li><a href="#about" className="text-primary-foreground/80 hover:text-heritage transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-primary-foreground/80 hover:text-heritage transition-colors">Contact</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-playfair font-semibold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Beach Tours</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Mountain Adventures</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Heritage Sites</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Transportation</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Hotel Booking</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Custom Packages</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair font-semibold text-lg mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-heritage mt-1" />
                <div className="text-primary-foreground/80">
                  <div>Karnataka, India</div>
                  <div className="text-sm">Serving across South India</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-heritage" />
                <div className="text-primary-foreground/80">
                  +91 86606 66855
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-heritage" />
                <div className="text-primary-foreground/80">
                  naveen@nktoursandtravells.com
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="mt-6 p-4 bg-primary-foreground/5 rounded-lg">
              <h4 className="font-semibold mb-2">Working Hours</h4>
              <div className="text-sm text-primary-foreground/80 space-y-1">
                <div>Mon - Sat: 9:00 AM - 8:00 PM</div>
                <div>Sunday: 10:00 AM - 6:00 PM</div>
                <div className="text-heritage">24/7 Emergency Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-primary-foreground/80 text-sm">
              © 2024 Sumanth Car Rentals. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Privacy Policy</a>
              <a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Terms of Service</a>
              <a href="#" className="text-primary-foreground/80 hover:text-heritage transition-colors">Cancellation Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;