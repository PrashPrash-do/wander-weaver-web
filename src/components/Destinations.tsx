import { bookOnWhatsApp } from "@/whatsapp";
import { MapPin, Star, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import beachImage from "@/assets/beach-destination.jpg";
import mountainImage from "@/assets/mountain-adventure.jpg";
import heritageImage from "@/assets/heritage-palace.jpg";

const Destinations = () => {
  const destinations = [
    {
      id: 1,
      name: "Coastal Paradise",
      location: "Kapu Beach, Udupi",
      image: beachImage,
      rating: 4.8,
      price: "₹2,999",
      duration: "2 Days",
      description: "Experience pristine beaches with golden sands and crystal clear waters perfect for a peaceful getaway.",
      features: ["Beach Activities", "Local Cuisine", "Sunset Views"],
      travelers: "156"
    },
    {
      id: 2,
      name: "Mountain Adventure",
      location: "Western Ghats",
      image: mountainImage,
      rating: 4.9,
      price: "₹4,499",
      duration: "3 Days",
      description: "Embark on thrilling mountain trails with breathtaking views and adventure activities.",
      features: ["Trekking", "Wildlife", "Photography"],
      travelers: "89"
    },
    {
      id: 3,
      name: "Heritage Journey",
      location: "Mysore Palace",
      image: heritageImage,
      rating: 4.7,
      price: "₹3,499",
      duration: "2 Days",
      description: "Discover rich cultural heritage and magnificent architecture of historical monuments.",
      features: ["Palace Tours", "Cultural Shows", "Local Crafts"],
      travelers: "234"
    }
  ];

  return (
    <section id="destinations" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
            Popular{" "}
            <span className="text-primary">Destinations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover breathtaking locations that will create memories to last a lifetime. 
            Each destination offers unique experiences crafted just for you.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <Card key={destination.id} className="group overflow-hidden border-border hover:shadow-strong transition-all duration-500 hover:-translate-y-2">
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-heritage text-heritage-foreground px-3 py-1 rounded-full font-semibold">
                  {destination.price}
                </div>

                {/* Rating */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4 text-heritage fill-heritage" />
                  <span className="text-sm font-medium">{destination.rating}</span>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Location */}
                <div className="flex items-center gap-2 text-muted-foreground mb-3">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{destination.location}</span>
                </div>

                {/* Title */}
                <h3 className="font-playfair font-semibold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                  {destination.name}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {destination.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.features.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">{destination.travelers} travelers</span>
                  </div>
                  <div className="text-sm text-primary font-medium">
                    {destination.duration}
                  </div>
                </div>

                {/* CTA Button */}
                <Button onClick={() => bookOnWhatsApp(`a trip to ${destination.name}`)} className="w-full mt-4 gradient-accent hover:opacity-90 transition-opacity">
                  Explore Destination
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" onClick={() => bookOnWhatsApp("your other destinations")} className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            Ask About Other Destinations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Destinations;