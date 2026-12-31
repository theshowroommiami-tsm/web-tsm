import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import GoogleReviewBadge from "@/components/conversion/GoogleReviewBadge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, CheckCircle, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { pageSEO, pageFAQs, getPageStructuredData } from "@/utils/seo";
import FloatingCallButton from "@/components/FloatingCallButton";
import SolutionSection from "@/components/conversion/SolutionSection";
import SocialProof from "@/components/conversion/SocialProof";
import FAQSection from "@/components/conversion/FAQSection";
import EstimateRequest from "@/components/custom-builds/EstimateRequest";
import { ESTIMATE_SECTION_ID, goToEstimate } from "@/lib/cbAnchor";
import { MOBILE_QUERY, hideFloatingCall, watchInView } from "@/lib/cbFloatingCall";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from "@/config/business";

const CustomBuilds = () => {
  // CALL NOW no se dibuja mientras el formulario está en pantalla en móvil (tapa errores de campo y el botón de enviar).
  const [mobile, setMobile] = useState(false);
  const [formInView, setFormInView] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.(MOBILE_QUERY);
    const onChange = () => setMobile(!!mq?.matches);
    onChange();
    mq?.addEventListener?.("change", onChange);
    const form = document.getElementById(ESTIMATE_SECTION_ID);
    const stopWatching = form ? watchInView(form, setFormInView) : undefined; // cuenta la entrada más reciente de cada lote
    return () => { mq?.removeEventListener?.("change", onChange); stopWatching?.(); };
  }, []);

  const customFeatures = ["Performance upgrades and modifications", "Luxury interior customization", "Custom paint and graphic work", "Suspension and handling upgrades", "Audio system integration", "Body kit installation"];

  const solutionBenefits = [
    "Custom styling that makes your vehicle truly one-of-a-kind",
    "Performance enhancements for improved power and handling", 
    "Standout builds that turn heads and reflect your personality",
    "Expert craftsmanship with attention to every detail",
    "High-quality components from trusted manufacturers",
    "Comprehensive consultation throughout the build process"
  ];


  const faqs = pageFAQs.customBuilds;

  const recentProjects = [
    {
      image: "/lovable-uploads/052fa390-28f4-403d-829a-4dd224ff64d2.png",
      title: "Custom Suspension Build",
      description: "Performance suspension upgrade with custom powder coating"
    },
    {
      image: "/lovable-uploads/cc1a09e4-9816-41ae-9fc6-c36e9a55cdae.png", 
      title: "Off-Road Beast",
      description: "Complete custom off-road transformation with aggressive styling"
    },
    {
      image: "/lovable-uploads/398713b3-eca5-4d68-bcb6-2342646c7d3a.png",
      title: "Custom Jeep Build",
      description: "Full custom build with performance upgrades and unique design"
    }
  ];

  return (
    <>
      <SEOHead 
        seoData={pageSEO.customBuilds}
        structuredData={getPageStructuredData('customBuilds')}
      />
      <div className="min-h-screen bg-background">
        <Navigation />
        
        {/* Hero Section */}
        <header className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 z-0" style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&h=1080&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.2
          }} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/70 z-10" />
          
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              to="/" 
              className="inline-flex items-center text-neon-cyan hover:text-neon-pink transition-colors duration-300 mb-8"
              aria-label="Back to Home"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Home
            </Link>
            
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold mb-6">
                <span className="neon-text">Custom Builds</span>
              </h1>
              <p className="text-xl text-neon-cyan font-rajdhani font-medium mb-8 max-w-3xl mx-auto">
                Custom design • Performance upgrades • Miami's best craftsmanship
              </p>
              
              <div className="flex flex-col items-center">
                <a href={BUSINESS_PHONE_HREF} data-call-location="page_body">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue text-white font-bold px-8 py-4 rounded-lg neon-border transition-all duration-300 transform hover:scale-105"
                  >
                    <Phone className="mr-2" size={20} />
                    Schedule Consultation - {BUSINESS_PHONE_DISPLAY}
                  </Button>
                </a>
                <div className="mt-4">
                <a href="#estimate" onClick={goToEstimate} data-cta-location="hero">
                  <Button size="lg" variant="outline" className="border-neon-cyan text-neon-cyan font-bold px-8 py-4 rounded-lg">
                    Request a Custom Build Estimate
                  </Button>
                </a>
                </div>
                <p className="text-sm text-neon-cyan mt-3 font-medium mb-8">
                  Free consultation • Custom design mockups included
                </p>
              </div>
              
              {/* Google Reviews badge at bottom of hero */}
              <div className="mt-8">
                <GoogleReviewBadge variant="hero" className="mx-auto" />
              </div>
            </div>
          </div>
        </header>

        <main>
          {/* Recent Projects Section */}
          <section className="py-16 bg-card/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-orbitron font-bold mb-4">
                  <span className="neon-text">Recent Projects</span>
                </h2>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                  Check out some of our latest custom build masterpieces showcasing our craftsmanship and attention to detail
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {recentProjects.map((project, index) => (
                  <div key={index} className="bg-card rounded-lg overflow-hidden border border-neon-purple/30 hover:border-neon-pink/50 transition-colors duration-300">
                    <div className="aspect-w-16 aspect-h-12 relative overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-orbitron font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-300">
                        {project.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-10">
                <a href="#estimate" onClick={goToEstimate} data-cta-location="after_projects">
                  <Button size="lg" variant="outline" className="border-neon-cyan text-neon-cyan font-bold px-8 py-4 rounded-lg">
                    Request a Custom Build Estimate
                  </Button>
                </a>
              </div>
            </div>
          </section>

          {/* Vision to Reality + formulario de estimado (una sola sección).
              Orden del DOM: texto, foto, formulario. En móvil y tablet la foto va al final (order-last);
              desde lg el texto y la foto quedan a la izquierda y el formulario ocupa la columna derecha.
              El formulario es mucho más alto que el texto: la foto lo acompaña al desplazar (sticky, bajo la barra fija). */}
          <section className="py-16 miami-bg" aria-labelledby="service-overview">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-x-12 gap-y-12 items-start lg:gap-y-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
                <article className="lg:col-start-1 lg:row-start-1">
                  <h2 id="service-overview" className="text-3xl font-orbitron font-bold mb-6">
                    <span className="neon-text">Vision to Reality</span>
                  </h2>
                  <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                    Our custom build services transform your vision into reality, whether you're 
                    looking for performance upgrades, aesthetic modifications, or complete vehicle 
                    transformations that turn heads on Miami streets.
                  </p>
                  <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                    From luxury interior customizations to high-performance engine modifications, 
                    we combine artistry with engineering excellence to create automotive masterpieces 
                    that are truly one-of-a-kind.
                  </p>
                  
                  <a href={BUSINESS_PHONE_HREF} data-call-location="page_body">
                    <Button size="lg" className="bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue text-white font-bold px-8 py-4 rounded-lg neon-border transition-all duration-300">
                      <Phone className="mr-2" size={20} />
                      Schedule Consultation
                    </Button>
                  </a>
                </article>

                <div className="relative order-last lg:order-none lg:sticky lg:top-28 lg:col-start-1 lg:row-start-2">
                  <img 
                    src="/lovable-uploads/703ad203-a160-4b28-977b-8226419a3191.png" 
                    alt="Custom automotive build workspace at Showroom Miami showcasing precision craftsmanship and bespoke modifications"
                    className="w-full h-auto rounded-lg neon-border"
                    loading="lazy"
                    width="600"
                    height="400"
                  />
                  <div className="absolute -bottom-6 -right-2 lg:-right-6 bg-gradient-to-r from-neon-pink to-neon-purple p-4 rounded-lg">
                    <Wrench className="text-white" size={32} />
                  </div>
                </div>

                <EstimateRequest className="lg:col-start-2 lg:row-start-1 lg:row-span-2" />
              </div>
            </div>
          </section>

          {/* Solution Section */}
          <SolutionSection 
            title="Bring Your Vision to Life"
            subtitle="Transform your vehicle with custom modifications that reflect your unique style and performance needs"
            benefits={solutionBenefits}
          />

          {/* Custom Features */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-orbitron font-bold mb-4">
                  <span className="neon-text">Our Specialties</span>
                </h2>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                  Comprehensive customization services tailored to your unique vision and requirements
                </p>
              </div>

              <div className="bg-card rounded-lg p-8 border border-neon-purple/30">
                <div className="flex items-center mb-6">
                  <Wrench className="text-neon-pink mr-4" size={32} />
                  <h3 className="text-2xl font-orbitron font-bold text-white">Custom Build Services</h3>
                </div>
                <p className="text-gray-300 mb-6">
                  Transform your vehicle with custom modifications that reflect your style 
                  and enhance performance to your exact specifications.
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {customFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <CheckCircle className="text-neon-green mr-3 flex-shrink-0" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Process Timeline */}
          <section className="py-16 miami-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-orbitron font-bold mb-4">
                  <span className="neon-text">Our Process</span>
                </h2>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                  From concept to completion, we guide you through every step of your custom build journey
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  {
                    step: "01",
                    title: "Consultation",
                    desc: "Detailed discussion of your vision and requirements"
                  },
                  {
                    step: "02",
                    title: "Design",
                    desc: "Custom design plan and 3D visualization"
                  },
                  {
                    step: "03",
                    title: "Build",
                    desc: "Expert craftsmanship and precision execution"
                  },
                  {
                    step: "04",
                    title: "Reveal",
                    desc: "Final inspection and your dream car delivery"
                  }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-gradient-to-r from-neon-pink to-neon-purple rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-orbitron font-bold">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-orbitron font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="text-center mt-12">
                <a href="#estimate" onClick={goToEstimate} data-cta-location="after_process">
                  <Button size="lg" variant="outline" className="border-neon-cyan text-neon-cyan font-bold px-8 py-4 rounded-lg">
                    Request a Custom Build Estimate
                  </Button>
                </a>
              </div>
            </div>
          </section>

          {/* Social Proof */}
          <SocialProof />

          {/* FAQ Section */}
          <FAQSection faqs={faqs} />

          {/* CTA Section */}
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-orbitron font-bold mb-6">
                <span className="neon-text">Ready to Build Your Dream?</span>
              </h2>
              <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                Contact us today for a consultation on your custom build project. 
                Let's transform your vision into the ultimate automotive masterpiece.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={BUSINESS_PHONE_HREF} data-call-location="page_body">
                  <Button size="lg" className="bg-gradient-to-r from-neon-pink to-neon-purple hover:from-neon-purple hover:to-neon-blue text-white font-bold px-8 py-4 rounded-lg transition-all duration-300">
                    <Phone className="mr-2" size={20} />
                    Call {BUSINESS_PHONE_DISPLAY}
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        {!hideFloatingCall(mobile, formInView) && <FloatingCallButton />}
      </div>
    </>
  );
};

export default CustomBuilds;
