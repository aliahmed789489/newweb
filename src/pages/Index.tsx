import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ServiceCard, SectionHeading, StatCard, FeatureItem } from "@/components/ui/ServiceCard";
import { SEOHead } from "@/components/SEOHead";
import heroImage from "@/assets/hero-family.jpg";
import {
  Car,
  Home,
  Heart,
  Briefcase,
  Shield,
  HeartPulse,
  Clock,
  Award,
  PhoneCall,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Auto Insurance",
    description: "Protect your vehicle with coverage options designed for safety, affordability, and peace of mind.",
  },
  {
    icon: Home,
    title: "Home Insurance",
    description: "Safeguard your home and belongings against fire, theft, natural disasters, and unexpected damage.",
  },
  {
    icon: Heart,
    title: "Life Insurance",
    description: "Secure your family's future with flexible life insurance solutions that provide long-term financial protection.",
  },
  {
    icon: Briefcase,
    title: "Business Insurance",
    description: "Comprehensive coverage to protect your business assets, employees, and operations.",
  },
  {
    icon: Shield,
    title: "Long-Term Care",
    description: "Plan ahead with smart long-term care solutions that protect your health and finances.",
  },
  {
    icon: HeartPulse,
    title: "Medicare Coverage",
    description: "Expert guidance on Medicare Supplements and Advantage Plans for confident, informed decisions.",
  },
];

const Index = () => {
  return (
    <>
      <SEOHead
        title="Home"
        description="Scott Fishkin Insurance - Established in 1998, providing reliable protection for auto, home, life, business, and Medicare needs. Get a free quote today."
        keywords="insurance, auto insurance, home insurance, life insurance, Medicare, Farmers Insurance"
      />
      
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Happy family in front of their home"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy/60" />
          </div>

          {/* Content */}
          <div className="container relative z-10 py-20">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-gold font-medium text-sm tracking-wider uppercase mb-6 animate-fade-in">
                <Shield className="w-4 h-4" />
                Established 1998 • Farmers Insurance Agency
              </span>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                Protecting What Matters Most — Today and Tomorrow
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                A full-service insurance agency proudly representing Farmers Insurance, offering reliable protection for auto, home, life, business, and Medicare needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <Button variant="hero" size="xl" asChild>
                  <Link to="/contact">Get a Free Quote</Link>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <Link to="/contact">Schedule a Consultation</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-primary py-12">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatCard value="25+" label="Years of Experience" />
              <StatCard value="5,000+" label="Families Protected" />
              <StatCard value="24/7" label="Claims Support" />
              <StatCard value="A+" label="Financial Strength" />
            </div>
          </div>
        </section>

        {/* Trust & Experience Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <SectionHeading
                  subtitle="Why Choose Us"
                  title="Over Two Decades of Insurance Excellence"
                  description="Established in 1998, Scott Fishkin Insurance has helped individuals, families, and businesses protect what matters most. With decades of experience and the backing of Farmers Insurance, we deliver dependable coverage, exceptional claims support, and personalized service."
                />
                <div className="mt-10 space-y-6">
                  <FeatureItem
                    icon={Award}
                    title="Award-Winning Service"
                    description="Recognized by J.D. Power and Associates for outstanding customer satisfaction and claims handling."
                  />
                  <FeatureItem
                    icon={Clock}
                    title="24/7 Claims Support"
                    description="Our crisis-trained professionals are available around the clock when you need them most."
                  />
                  <FeatureItem
                    icon={CheckCircle}
                    title="Personalized Coverage"
                    description="We take the time to understand your unique needs and find the right coverage at the right value."
                  />
                </div>
              </div>
              <div className="relative">
                <div className="bg-card rounded-2xl p-8 shadow-card border border-border">
                  <h3 className="font-heading font-bold text-2xl text-foreground mb-4">
                    Backed by One of the Largest Insurance Groups in the World
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    For more than eight decades, Farmers Insurance has helped Americans recover after life's unexpected events. As one of the largest multi-line insurance groups globally, Farmers has the financial strength to pay claims — whether it's an earthquake in California, a tornado in Kansas, or a car accident or house fire close to home.
                  </p>
                  <Button variant="outline" asChild>
                    <Link to="/about">
                      Learn More About Us
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container">
            <SectionHeading
              subtitle="Our Services"
              title="Insurance Solutions Tailored to You"
              description="From auto and home to life, business, and Medicare, we provide comprehensive coverage options to protect every aspect of your life."
              centered
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {services.map((service) => (
                <ServiceCard
                  key={service.title}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  link="/services"
                />
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="default" size="lg" asChild>
                <Link to="/services">
                  Explore All Services
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <SectionHeading
                subtitle="Our Promise"
                title="The Right Coverage at the Right Value"
                description="We understand insurance represents a significant portion of your monthly budget. Our goal is to provide the best possible coverage at the best value, ensuring peace of mind without unnecessary costs."
                centered
              />
              <div className="mt-12 grid sm:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <h4 className="font-heading font-semibold text-lg mb-2">Comprehensive Coverage</h4>
                  <p className="text-muted-foreground text-sm">Protection for every aspect of your life</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-gold" />
                  </div>
                  <h4 className="font-heading font-semibold text-lg mb-2">Financial Security</h4>
                  <p className="text-muted-foreground text-sm">Backed by one of the largest insurers</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <PhoneCall className="w-8 h-8 text-gold" />
                  </div>
                  <h4 className="font-heading font-semibold text-lg mb-2">Personal Service</h4>
                  <p className="text-muted-foreground text-sm">A dedicated agent who knows your name</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 gradient-hero">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">
                Let's Protect Your Future with Confidence
              </h2>
              <p className="text-lg text-primary-foreground/85 mb-10">
                Get personalized insurance solutions tailored to your needs. Request a free quote or speak with one of our experienced agents today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/contact">Request a Quote</Link>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <Link to="/contact">Talk to an Agent</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
