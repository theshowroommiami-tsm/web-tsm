import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from "@/config/business";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  phoneText?: string;
  className?: string;
  children?: ReactNode;
}

const CTASection = ({ title, subtitle, phoneText = `Call ${BUSINESS_PHONE_DISPLAY}`, className = "", children }: CTASectionProps) => {
  return (
    <section className={`py-16 ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-orbitron font-bold mb-6">
          <span className="neon-text">{title}</span>
        </h2>
        {subtitle && (
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">{subtitle}</p>
        )}
        
        <a href={BUSINESS_PHONE_HREF} data-call-location="page_body">
          <Button size="lg" className="bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
            <Phone className="mr-2" size={20} />
            {phoneText}
          </Button>
        </a>
        {children}
      </div>
    </section>
  );
};

export default CTASection;
