import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ContactSection from '../components/ContactSection';

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact Us - Pro Cleaning Services</title>
        <meta name="description" content="Get in touch with Pro Cleaning Services for a free quote. We offer professional cleaning services in Puchong, Selangor." />
      </Helmet>

      {/* Header */}
      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden bg-[#0A2558]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=2071&auto=format&fit=crop" 
            alt="Contact Us" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A2558] to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            We're here to help with all your cleaning needs. Reach out to us today for a free consultation and quote.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}
