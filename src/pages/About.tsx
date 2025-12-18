import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionHeading, FeatureItem, StatCard } from "@/components/ui/ServiceCard";
import { SEOHead } from "@/components/SEOHead";
import {
  Shield,
  Users,
  Award,
  Clock,
  Heart,
  Target,
  Handshake,
  ArrowRight,
} from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Reliability",
    description: "We stand behind our promises with consistent, dependable service you can count on.",
  },
  {
    icon: Target,
    title: "Financial Security",
    description: "Backed by the strength of Farmers Insurance, ensuring your claims are always paid.",
  },
  {
    icon: Users,
    title: "Education First",
    description: "We take time to explain your options clearly so you can make informed decisions.",
  },
  {
    icon: Handshake,
    title: "Long-Term Relationships",
    description: "We're not just selling policies — we're building partnerships that last for years.",
  },
];

const About = () => {
  return (
    <>
      <SEOHead
        title="About Us"
        description="Learn about Scott Fishkin Insurance, a trusted Farmers Insurance agency established in 1998, providing personalized insurance solutions for over two decades."
        keywords="about Scott Fishkin Insurance, Farmers Insurance agency, insurance agent, trusted insurance"
      />

      <main>
        {/* Hero Section */}
        <section className="py-20 md:py-28 gradient-hero">
          <div className="container">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-gold font-medium text-sm tracking-wider uppercase mb-6">
                <Shield className="w-4 h-4" />
                About Us
              </span>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6">
                A Local Agency with Global Strength
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed">
                Established in 1998, Scott Fishkin Insurance has built a reputation for trust, expertise, and personalized service in our community.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-primary py-12">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatCard value="1998" label="Year Established" />
              <StatCard value="25+" label="Years of Experience" />
              <StatCard value="5,000+" label="Clients Served" />
              <StatCard value="100%" label="Commitment" />
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <SectionHeading
                  subtitle="Our Story"
                  title="Two Decades of Protecting Families"
                />
                <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    Scott Fishkin Insurance was established in 1998 with a commitment to protecting individuals, families, and businesses through dependable insurance solutions. What started as a vision to provide honest, personalized insurance guidance has grown into a trusted agency serving thousands of clients.
                  </p>
                  <p>
                    As a proud Farmers Insurance agency, we combine the personal touch of a local business with the financial strength and resources of one of the world's leading insurance providers. This unique combination allows us to offer comprehensive coverage options while maintaining the personalized service our clients deserve.
                  </p>
                  <p>
                    Our mission is simple: provide clear guidance, strong coverage, and real value to every client we serve. Whether you're protecting your first car, insuring your family home, or planning for retirement, we're here to help you navigate your insurance needs with confidence.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="bg-card rounded-2xl p-10 shadow-card border border-border text-center">
                  <div className="w-24 h-24 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-12 h-12 text-gold" />
                  </div>
                  <blockquote className="text-xl font-heading font-semibold text-foreground mb-4">
                    "Our goal is to provide the best possible coverage at the best value, ensuring peace of mind without unnecessary costs."
                  </blockquote>
                  <p className="text-muted-foreground">
                    — Scott Fishkin, Founder
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container">
            <SectionHeading
              subtitle="Our Values"
              title="What We Stand For"
              description="These core values guide everything we do, from how we serve our clients to how we build lasting relationships."
              centered
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
              {values.map((value) => (
                <div key={value.title} className="bg-card rounded-xl p-8 shadow-soft border border-border text-center">
                  <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Farmers Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <SectionHeading
                subtitle="Our Partner"
                title="Backed by Farmers Insurance"
                description="For more than eight decades, Farmers Insurance has helped Americans recover after life's unexpected events."
                centered
              />
              <div className="mt-12 space-y-8">
                <FeatureItem
                  icon={Shield}
                  title="Financial Strength"
                  description="As one of the largest multi-line insurance groups globally, Farmers has the financial resources to pay claims — no matter the size or scope of the event."
                />
                <FeatureItem
                  icon={Award}
                  title="Award-Winning Claims Service"
                  description="Our 24-hour, award-winning claims center is staffed by crisis-trained professionals recognized by J.D. Power and Associates for speed, fairness, and courtesy."
                />
                <FeatureItem
                  icon={Clock}
                  title="80+ Years of Experience"
                  description="With over eight decades of experience, Farmers has helped millions of Americans protect their homes, vehicles, businesses, and families."
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 gradient-hero">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">
                Ready to Work with Us?
              </h2>
              <p className="text-lg text-primary-foreground/85 mb-10">
                Experience the difference personalized service makes. Contact us today to discuss your insurance needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/contact">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <Link to="/services">View Our Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
