import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link?: string;
}

export const ServiceCard = ({ icon: Icon, title, description, link }: ServiceCardProps) => {
  const content = (
    <div className="group bg-card rounded-xl p-8 shadow-card hover:shadow-lg transition-all duration-300 border border-border hover:border-gold/30 h-full">
      <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
        <Icon className="w-7 h-7 text-gold" />
      </div>
      <h3 className="font-heading font-bold text-xl text-foreground mb-3 group-hover:text-gold transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );

  if (link) {
    return (
      <Link to={link} className="block h-full">
        {content}
      </Link>
    );
  }

  return content;
};

interface StatCardProps {
  value: string;
  label: string;
}

export const StatCard = ({ value, label }: StatCardProps) => {
  return (
    <div className="text-center">
      <div className="font-heading font-bold text-4xl md:text-5xl text-gold mb-2">
        {value}
      </div>
      <div className="text-primary-foreground/80 text-sm font-medium">
        {label}
      </div>
    </div>
  );
};

interface FeatureItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const FeatureItem = ({ icon: Icon, title, description }: FeatureItemProps) => {
  return (
    <div className="flex gap-5">
      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
        <Icon className="w-6 h-6 text-gold" />
      </div>
      <div>
        <h4 className="font-heading font-semibold text-lg text-foreground mb-2">
          {title}
        </h4>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export const SectionHeading = ({ subtitle, title, description, centered = false, light = false }: SectionHeadingProps) => {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {subtitle && (
        <span className="inline-block font-medium text-gold text-sm tracking-wider uppercase mb-4">
          {subtitle}
        </span>
      )}
      <h2 className={`font-heading font-bold text-3xl md:text-4xl lg:text-5xl ${light ? "text-primary-foreground" : "text-foreground"} mb-4`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg ${light ? "text-primary-foreground/80" : "text-muted-foreground"} leading-relaxed`}>
          {description}
        </p>
      )}
    </div>
  );
};
