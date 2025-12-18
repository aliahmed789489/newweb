import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionHeading } from "@/components/ui/ServiceCard";
import { SEOHead } from "@/components/SEOHead";
import { useToast } from "@/hooks/use-toast";
import {
  Shield,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";

const insuranceTypes = [
  "Auto Insurance",
  "Home Insurance",
  "Life Insurance",
  "Business Insurance",
  "Long-Term Care",
  "Medicare",
  "Other",
];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Quote Request Submitted!",
      description: "We'll get back to you within 24 hours.",
    });
  };

  return (
    <>
      <SEOHead
        title="Contact Us"
        description="Get a free insurance quote from Scott Fishkin Insurance. Contact us for auto, home, life, business, or Medicare insurance questions."
        keywords="insurance quote, contact insurance agent, free quote, Farmers Insurance"
      />

      <main>
        {/* Hero Section */}
        <section className="py-20 md:py-28 gradient-hero">
          <div className="container">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-gold font-medium text-sm tracking-wider uppercase mb-6">
                <Shield className="w-4 h-4" />
                Contact Us
              </span>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6">
                Let's Start Protecting What Matters
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed">
                Request a free quote or schedule a consultation with our experienced insurance professionals.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1">
                <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
                  Get in Touch
                </h2>
                <p className="text-muted-foreground mb-8">
                  Have questions? We're here to help. Reach out to us through any of the following methods or fill out the form.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                      <p className="text-muted-foreground">(123) 456-7890</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Email</h4>
                      <p className="text-muted-foreground">info@scottfishkininsurance.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Address</h4>
                      <p className="text-muted-foreground">
                        123 Insurance Ave<br />
                        City, State 12345
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Hours</h4>
                      <p className="text-muted-foreground">
                        Monday - Friday: 9am - 5pm<br />
                        Saturday - Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-2xl p-8 md:p-10 shadow-card border border-border">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-gold" />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-foreground mb-4">
                        Thank You!
                      </h3>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        Your quote request has been submitted successfully. One of our agents will contact you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-heading font-bold text-2xl text-foreground mb-2">
                        Request a Free Quote
                      </h3>
                      <p className="text-muted-foreground mb-8">
                        Fill out the form below and we'll get back to you within 24 hours.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name *</Label>
                            <Input
                              id="name"
                              name="name"
                              placeholder="John Smith"
                              required
                              className="h-12"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              placeholder="(123) 456-7890"
                              required
                              className="h-12"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              placeholder="john@example.com"
                              required
                              className="h-12"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="insurance-type">Insurance Type *</Label>
                            <Select name="insurance-type" required>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder="Select insurance type" />
                              </SelectTrigger>
                              <SelectContent>
                                {insuranceTypes.map((type) => (
                                  <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, "-")}>
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message</Label>
                          <Textarea
                            id="message"
                            name="message"
                            placeholder="Tell us about your insurance needs..."
                            rows={5}
                            className="resize-none"
                          />
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <p className="text-xs text-muted-foreground">
                            Your information is kept private and secure.
                          </p>
                          <Button
                            type="submit"
                            variant="gold"
                            size="lg"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              "Submitting..."
                            ) : (
                              <>
                                Submit Request
                                <Send className="w-4 h-4 ml-2" />
                              </>
                            )}
                          </Button>
                        </div>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Note Section */}
        <section className="py-16 bg-secondary">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <SectionHeading
                title="We're Here When You Need Us"
                description="Our experienced team is ready to help you find the right coverage. Whether you prefer a phone call, email, or in-person meeting, we're happy to accommodate your needs."
                centered
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;
