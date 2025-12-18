import { Link } from "react-router-dom";
import { Shield, Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { name: "Auto Insurance", path: "/services#auto" },
    { name: "Home Insurance", path: "/services#home" },
    { name: "Life Insurance", path: "/services#life" },
    { name: "Business Insurance", path: "/services#business" },
    { name: "Medicare", path: "/services#medicare" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Get a Quote", path: "/contact" },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gold">
                <Shield className="w-7 h-7 text-navy-dark" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-primary-foreground leading-tight">
                  Scott Fishkin
                </span>
                <span className="text-xs text-primary-foreground/70 font-medium tracking-wide">
                  INSURANCE
                </span>
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-4">
              Established in 1998, proudly representing Farmers Insurance with reliable protection for auto, home, life, business, and Medicare needs.
            </p>
            <p className="text-xs text-primary-foreground/60">
              A Farmers Insurance® Agency
            </p>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Insurance Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/80 text-sm">(123) 456-7890</p>
                  <p className="text-primary-foreground/60 text-xs">Mon-Fri 9am-5pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <p className="text-primary-foreground/80 text-sm">info@scottfishkininsurance.com</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <p className="text-primary-foreground/80 text-sm">
                  123 Insurance Ave<br />
                  City, State 12345
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Scott Fishkin Insurance. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-xs text-center">
              Insurance products offered through Farmers Insurance
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
