import { MapPin, Users, Award, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: MapPin,
      title: "Expert Local Guides",
      description: "Our experienced guides know every hidden gem and story behind each destination."
    },
    {
      icon: Users,
      title: "Personalized Service",
      description: "We tailor every journey to match your preferences and create unique experiences."
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized for excellence in customer service and travel experiences."
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock assistance to ensure your peace of mind throughout your journey."
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
                About{" "}
                <span className="text-primary">NK Tours & Travels</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                At NK Tours and Travels, we believe that travel should be accessible to everyone. 
                That's why we started our company with the goal of creating affordable travel 
                packages that cater to all types of travelers.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With years of experience in the travel industry, we have built strong 
                relationships with local guides, hotels, and transport providers to ensure 
                you get the best value for your money while experiencing authentic local culture.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="bg-primary/5 p-6 rounded-lg border-l-4 border-primary">
              <h3 className="font-playfair font-semibold text-xl text-foreground mb-3">
                Our Mission
              </h3>
              <p className="text-muted-foreground">
                To make every journey memorable by providing exceptional service, 
                authentic experiences, and affordable travel solutions that connect 
                people with the beauty and culture of incredible destinations.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-card rounded-2xl p-8 shadow-medium">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Destinations Covered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Customer Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5+</div>
              <div className="text-muted-foreground">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;