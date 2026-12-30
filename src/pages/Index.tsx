
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import GoogleReviewBadge from "@/components/conversion/GoogleReviewBadge";
import SolutionSection from "@/components/conversion/SolutionSection";
import SocialProof from "@/components/conversion/SocialProof";
import FAQSection from "@/components/conversion/FAQSection";
import CTASection from "@/components/conversion/CTASection";
import OptimizedImage from "@/components/ui/optimized-image";
import ImageSkeleton from "@/components/ui/image-skeleton";
import InsuranceLogosSlider from "@/components/InsuranceLogosSlider";
import { Phone, Star, Wrench, Truck, Car, Palette, ArrowRight, MapPin, Clock, Mail } from "lucide-react";
import { pageSEO, pageFAQs, getPageStructuredData } from "@/utils/seo";
import FloatingCallButton from "@/components/FloatingCallButton";
import JotformEmbed from "@/components/JotformEmbed";
import { JOTFORM_FORMS } from "@/lib/jotformEmbed";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from "@/config/business";

const Index = () => {
  const services = [
    {
      icon: Wrench,
      title: "Collision Repair & Custom Builds",
      description: "Insurance accepted collision repair with same-day estimates. Custom builds that turn heads on Ocean Drive.",
      link: "/collision-repair",
      gradient: "from-neon-pink to-neon-purple"
    },
    {
      icon: Truck,
      title: "Emergency Towing",
      description: "Ferrari-safe towing with 15-minute response. Hydraulic flatbeds that won't scratch your investment.",
      link: "/emergency-towing",
      gradient: "from-neon-purple to-neon-blue"
    },
    {
      icon: Car,
      title: "Exotic & Luxury Car Rentals",
      description: "Drive Miami in style. Lamborghini, Ferrari, McLaren ready now. Perfect for events and business.",
      link: "/exotic-rentals",
      gradient: "from-neon-blue to-neon-cyan"
    },
    {
      icon: Palette,
      title: "Wraps, Tints & PPF",
      description: "Hurricane-proof protection and head-turning wraps. Ceramic tints that block Miami's brutal sun.",
      link: "/wraps-and-tints",
      gradient: "from-neon-cyan to-neon-pink"
    }
  ];

  const solutions = [
    "✓ Insurance accepted - we handle the paperwork",
    "✓ 15-minute towing response with Ferrari-safe equipment",
    "✓ Factory-quality collision repair in 2-5 days",
    "✓ Custom builds that turn heads on Ocean Drive",
    "✓ Same-day estimates and transparent pricing",
    "✓ Serving Brickell, South Beach, Coral Gables & beyond"
  ];


  const faqs = pageFAQs.home;

  const galleryImages = [
    "/lovable-uploads/078e1f89-841f-43b0-a20c-89555e1a8b71.png",
    "/lovable-uploads/6c0c7716-780a-47df-8385-4148a40f1e6a.png",
    "/lovable-uploads/c4ed0f78-1029-4872-9b3f-f9917a6fd97d.png",
    "/lovable-uploads/ab59bc37-1aed-400a-8c65-69dbe659533d.png",
    "/lovable-uploads/854b829d-6bb4-4ab9-83d6-ebf2aa0f40cb.png",
    "/lovable-uploads/0854301b-9ea0-4c54-a045-0eae9d96c559.png"
  ];

  return (
    <>
      <SEOHead seoData={pageSEO.home} structuredData={getPageStructuredData('home')} />
      <div className="min-h-screen bg-background">
        <Navigation />

        {/* Hero Section with Optimized Background */}
        <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Optimized Hero Background */}
          <div className="absolute inset-0 z-0">
            <OptimizedImage
              src="/lovable-uploads/72157161-abaa-4935-b3a0-7c261301cec1.png"
              alt="Showroom Miami luxury automotive background"
              priority={true}
              className="w-full h-full object-cover opacity-40"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90 z-10" />
          
          <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-orbitron font-black mb-6" style={{
              textShadow: '3px 3px 0px rgba(0,0,0,0.8), 6px 6px 0px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.1)'
            }}>
              <span className="text-white">THE SHOWROOM</span>
              <br />
              <span className="neon-text animate-neon-pulse text-neon-pink">MIAMI</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-neon-cyan font-rajdhani font-medium mb-4" style={{
              textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 10px rgba(0,234,255,0.3)'
            }}>
              Miami's Premier Auto Experts
            </p>
            
            <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto leading-relaxed" style={{
              textShadow: '1px 1px 3px rgba(0,0,0,0.9)'
            }}>
              Collision repair • 24/7 towing • Exotic rentals ready now
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <a href={BUSINESS_PHONE_HREF} data-call-location="page_body">
                <Button size="lg" className="bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue text-white font-bold px-8 py-4 rounded-lg neon-border transition-all duration-300 transform hover:scale-105">
                  <Phone className="mr-2" size={20} />
                  Call Now
                </Button>
              </a>
              <Link to="/exotic-rentals">
                <Button variant="outline" size="lg" className="border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
                  Rent Now
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>

            <a href={BUSINESS_PHONE_HREF} className="text-2xl font-orbitron font-bold text-neon-cyan hover:text-neon-pink transition-colors duration-300 mb-8 block" data-call-location="page_body">
              {BUSINESS_PHONE_DISPLAY}
            </a>

            <GoogleReviewBadge variant="hero" className="mt-6" />
          </div>
        </header>

        <main>
          {/* Solution Section */}
          <SolutionSection 
            title="We Solve These Problems Daily"
            subtitle="Here's exactly what you get when you choose The Showroom Miami:"
            benefits={solutions}
          />

          {/* Insurance Logos Slider */}
          <InsuranceLogosSlider />

          {/* Mid-Page CTA */}
          <CTASection 
            title="Ready to Get Started?"
            subtitle="Call now and let's solve your car problems today."
            phoneText="Get Free Quote"
          />

          {/* Services Grid */}
          <section className="py-20" aria-labelledby="services-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 id="services-heading" className="text-3xl sm:text-4xl font-orbitron font-bold mb-4">
                  <span className="neon-text">Our Services</span>
                </h2>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                  Comprehensive automotive solutions tailored to Miami's luxury car culture
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                  <article key={index}>
                    <Link to={service.link} className="group relative bg-card rounded-lg p-8 border border-neon-purple/30 hover:border-neon-pink/50 transition-all duration-300 transform hover:scale-105 block">
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300`} />
                      
                      <div className="relative z-10">
                        <service.icon className="text-neon-cyan group-hover:text-neon-pink transition-colors duration-300 mb-4" size={48} />
                        <h3 className="text-xl font-orbitron font-bold text-white mb-3 group-hover:text-neon-pink transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-gray-300 mb-4 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex items-center text-neon-cyan group-hover:text-neon-pink transition-colors duration-300">
                          <span className="font-medium">Learn more about {service.title}</span>
                          <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" size={16} />
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Optimized Gallery Section */}
          <section className="py-20 miami-bg" aria-labelledby="gallery-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 id="gallery-heading" className="text-3xl sm:text-4xl font-orbitron font-bold mb-4">
                  <span className="neon-text">Our Work</span>
                </h2>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                  See why Miami drivers trust us with their most valuable vehicles
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryImages.map((image, index) => (
                  <figure key={index} className="relative group overflow-hidden rounded-lg aspect-[4/3] cursor-pointer">
                    <OptimizedImage
                      src={image}
                      alt={`Showroom Miami automotive work showcase ${index + 1} - luxury car services and customization`}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                      containerClassName="bg-gradient-to-br from-card/50 to-background/30"
                      priority={index < 2} // Prioritize first 2 images
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-pink/50 rounded-lg transition-colors duration-300" />
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* Social Proof */}
          <SocialProof />

          {/* FAQ Section */}
          <FAQSection faqs={faqs} />

          {/* Contact Section */}
          <section className="py-20" aria-labelledby="contact-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-orbitron font-bold mb-6">
                    <span className="neon-text">Get In Touch</span>
                  </h2>
                  <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                    Ready to transform your vehicle or need emergency assistance? 
                    Contact us today for premium automotive services in Miami.
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <Phone className="text-neon-cyan" size={24} />
                      <div>
                        <p className="text-white font-medium">Call Us</p>
                        <a href={BUSINESS_PHONE_HREF} className="text-neon-cyan hover:text-neon-pink transition-colors duration-300" data-call-location="page_body">
                          {BUSINESS_PHONE_DISPLAY}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <Mail className="text-neon-cyan" size={24} />
                      <div>
                        <p className="text-white font-medium">Email Us</p>
                        <a href="mailto:info@showroommiami.com" className="text-neon-cyan hover:text-neon-pink transition-colors duration-300">
                          info@showroommiami.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <MapPin className="text-neon-cyan" size={24} />
                      <div>
                        <p className="text-white font-medium">Visit Us</p>
                        <p className="text-gray-300">7820 NW 6th Ct, Miami, Florida</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <Clock className="text-neon-cyan" size={24} />
                      <div>
                        <p className="text-white font-medium">Business Hours</p>
                        <p className="text-gray-300">Monday - Friday: 9:00 AM - 5:00 PM</p>
                        <p className="text-gray-300">Emergency Towing: 24/7</p>
                      </div>
                    </div>
                  </div>
                </div>

                <JotformEmbed
                  formId={JOTFORM_FORMS.contact}
                  title="Send Us a Message"
                  initialHeight={860}
                  sentTitle="Message Sent Successfully!"
                  sentText="Thanks for contacting us. We'll get back to you shortly."
                />
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <CTASection 
            title="Don't Wait - Call Now!"
            subtitle="Your car problems won't solve themselves. Get expert help from Miami's most trusted auto shop."
            phoneText="Get Free Quote"
            className="bg-gradient-to-r from-neon-pink/10 to-neon-purple/10"
          />
        </main>

        <Footer />
        <FloatingCallButton />
      </div>
    </>
  );
};

export default Index;
