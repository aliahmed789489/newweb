import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/ServiceCard";
import { SEOHead } from "@/components/SEOHead";
import {
  Car,
  Home,
  Heart,
  Briefcase,
  Shield,
  HeartPulse,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    id: "auto",
    icon: Car,
    title: "Auto Insurance",
    description: "Protect your vehicle with coverage options designed for safety, affordability, and peace of mind.",
    features: [
      "Liability coverage for accidents",
      "Collision and comprehensive protection",
      "Uninsured/underinsured motorist coverage",
      "Roadside assistance and rental car coverage",
      "Multi-vehicle discounts available",
    ],
  },
  {
    id: "home",
    icon: Home,
    title: "Home Insurance",
    description: "Safeguard your home and belongings against fire, theft, natural disasters, and unexpected damage.",
    features: [
      "Dwelling and structure protection",
      "Personal property coverage",
      "Liability protection",
      "Additional living expenses coverage",
      "Flood and earthquake options",
    ],
  },
  {
    id: "life",
    icon: Heart,
    title: "Life Insurance",
    description: "Secure your family's future with flexible life insurance solutions that provide long-term financial protection.",
    features: [
      "Term life insurance options",
      "Whole life and universal life policies",
      "Flexible premium payments",
      "Living benefits and riders",
      "Estate planning protection",
    ],
  },
  {
    id: "business",
    icon: Briefcase,
    title: "Business Insurance",
    description: "Comprehensive coverage to protect your business assets, employees, and operations.",
    features: [
      "General liability coverage",
      "Commercial property protection",
      "Workers' compensation insurance",
      "Professional liability (E&O)",
      "Business interruption coverage",
    ],
  },
  {
    id: "ltc",
    icon: Shield,
    title: "Long-Term Care Planning",
    description: "Plan ahead with smart long-term care solutions that protect your health and finances.",
    features: [
      "Nursing home care coverage",
      "In-home care benefits",
      "Assisted living facility coverage",
      "Inflation protection options",
      "Flexible benefit periods",
    ],
  },
  {
    id: "medicare",
    icon: HeartPulse,
    title: "Medicare Education & Coverage",
    description: "We specialize in Medicare education, helping clients understand their options so you can make confident, informed decisions.",
    features: [
      "Medicare Supplement plans (Medigap)",
      "Medicare Advantage plans",
      "Prescription drug coverage (Part D)",
      "Enrollment guidance and support",
      "Annual plan review and optimization",
    ],
  },
];

const Services = () => {
  return (
    <>
      <SEOHead
        title="Insurance Services"
        description="Comprehensive insurance solutions including auto, home, life, business, long-term care, and Medicare coverage from Scott Fishkin Insurance."
        keywords="auto insurance, home insurance, life insurance, business insurance, Medicare, long-term care"
      />

      <main>
        {/* Hero Section */}
        <section className="py-20 md:py-28 gradient-hero">
          <div className="container">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-gold font-medium text-sm tracking-wider uppercase mb-6">
                <Shield className="w-4 h-4" />
                Our Services
              </span>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6">
                Insurance Solutions Tailored to Your Needs
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed">
                From protecting your family and home to securing your business and future, we offer comprehensive coverage options designed for every stage of life.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container">
            <div className="space-y-20">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center">
                        <service.icon className="w-7 h-7 text-gold" />
                      </div>
                      <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground">
                        {service.title}
                      </h2>
                    </div>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                      {service.description}
                    </p>
                    <ul className="space-y-4 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="gold" size="lg" asChild>
                      <Link to="/contact">
                        Get a Quote
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                  <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="bg-secondary rounded-2xl p-10 border border-border">
                      <service.icon className="w-24 h-24 text-gold/20 mx-auto" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <SectionHeading
                subtitle="Get Started"
                title="Ready to Protect What Matters?"
                description="Contact us today for a personalized quote. Our experienced agents are ready to help you find the right coverage at the right value."
                centered
              />
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="gold" size="xl" asChild>
                  <Link to="/contact">Request a Free Quote</Link>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <Link to="/about">Learn About Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Services;
