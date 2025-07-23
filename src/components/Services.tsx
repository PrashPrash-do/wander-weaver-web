import { Car, Plane, Hotel, Camera, MapPin, Utensils } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Car,
      title: "Transportation",
      description: "Comfortable and reliable transport options including cars, buses, and local transfers.",
      features: ["AC Vehicles", "Experienced Drivers", "GPS Tracking", "24/7 Support"]
    },
    {
      icon: Hotel,
      title: "Accommodation",
      description: "Handpicked hotels and resorts that offer comfort, value, and authentic local experiences.",
      features: ["Quality Hotels", "Best Rates", "Prime Locations", "Special Deals"]
    },
    {
      icon: MapPin,
      title: "Guided Tours",
      description: "Expert local guides who bring destinations to life with stories and insider knowledge.",
      features: ["Local Experts", "Cultural Insights", "Hidden Gems", "Flexible Itineraries"]
    },
    {
      icon: Camera,
      title: "Photography",
      description: "Professional photography services to capture your precious travel moments perfectly.",
      features: ["Professional Photos", "Drone Shots", "Instant Sharing", "Memory Albums"]
    },
    {
      icon: Utensils,
      title: "Food Experiences",
      description: "Curated dining experiences featuring local cuisine and traditional cooking classes.",
      features: ["Local Cuisine", "Cooking Classes", "Food Tours", "Dietary Options"]
    },
    {
      icon: Plane,
      title: "Flight Booking",
      description: "Hassle-free flight bookings with competitive prices and flexible travel dates.",
      features: ["Best Prices", "Flexible Dates", "Easy Cancellation", "Travel Insurance"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
            Our{" "}
            <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From transportation to accommodation, we handle every detail of your journey 
            so you can focus on making memories that will last a lifetime.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group border-border hover:shadow-medium transition-all duration-300 hover:-translate-y-1 bg-card">
              <CardContent className="p-8 text-center">
                {/* Icon */}
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <service.icon className="w-10 h-10 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="font-playfair font-semibold text-xl text-foreground mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-primary/5 rounded-2xl p-8 border border-primary/10">
          <h3 className="font-playfair font-semibold text-2xl text-foreground mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Contact us today to plan your perfect trip. Our travel experts are ready to 
            create a personalized itinerary that matches your dreams and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-card p-4 rounded-lg shadow-soft">
              <div className="font-semibold text-foreground">Call Us</div>
              <div className="text-primary">+91 86606 66855</div>
            </div>
            <div className="bg-card p-4 rounded-lg shadow-soft">
              <div className="font-semibold text-foreground">Email Us</div>
              <div className="text-primary">naveen@nktoursandtravells.com</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;