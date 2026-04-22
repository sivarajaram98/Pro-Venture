import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Award, ChevronRight } from 'lucide-react';
import { services } from '../data/services';
import ContactSection from '../components/ContactSection';

const specializations = [
  'Flooring Work',
  'Polishing and Refurbish',
  'Glass Cleaning',
  'Painting Work'
];

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <>
      <Helmet>
        <title>Pro Cleaning Services - Professional Cleaning in Selangor</title>
        <meta name="description" content="Professional cleaning services tailored for residential, commercial, and industrial properties. We specialize in bringing the shine back to your space." />
      </Helmet>

      {/* Hero Section */}
      <section id="home" className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop" 
            alt="Clean Office Space" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A2558]/90 to-[#0A2558]/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Award className="text-[#00AEEF] w-4 h-4" />
              <span className="text-white text-sm font-medium tracking-wide uppercase">Top Service Provider</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Create A Clean, Hygiene, Safe & <span className="text-[#00AEEF]">Healthy Environment</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl leading-relaxed">
              Professional cleaning services tailored for residential, commercial, and industrial properties. We specialize in bringing the shine back to your space.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/#services" className="bg-[#00AEEF] hover:bg-[#0095cc] text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-[#00AEEF]/40 hover:-translate-y-1 flex items-center justify-center">
                Explore Services <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/contact" className="bg-white hover:bg-slate-50 text-[#0A2558] px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-center border border-white">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-[#00AEEF] font-bold tracking-wider uppercase text-sm mb-2">About Pro Venture Cleaning Company</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-[#0A2558] mb-6 leading-tight">
                Your Trusted Partner for a Spotless Environment
              </h3>
              
              <div className="space-y-4 text-slate-600 text-lg mb-8 leading-relaxed">
                <p>
                  At Pro Venture Cleaning Company, we are committed to delivering reliable, high-quality cleaning services tailored to meet the needs of our clients. Established in <span className="font-semibold text-[#0A2558]">2024</span>, our company was founded with a clear vision — to provide professional cleaning solutions that combine efficiency, attention to detail, and customer satisfaction.
                </p>
                <p>
                  We understand that a clean environment is essential for both comfort and productivity. Whether it is residential, commercial, or specialized cleaning, our trained team uses effective techniques and modern equipment to ensure every space is left spotless and hygienic.
                </p>
                <p>
                  At Pro Venture Cleaning Company, we prioritize trust, consistency, and excellence in every job we undertake. Our goal is not just to meet expectations, but to exceed them by delivering outstanding results and building long-term relationships with our clients.
                </p>
                <p className="font-bold text-[#0A2558] text-xl mt-4 italic border-l-4 border-[#00AEEF] pl-4 py-2">
                  "Your cleanliness, our responsibility."
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-[#0A2558] rounded-full flex items-center justify-center text-white">
                  <Award size={32} />
                </div>
                <div>
                  <p className="font-bold text-xl text-[#0A2558]">Top Service</p>
                  <p className="text-slate-500">Guaranteed Satisfaction</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-full"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-full min-h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
                  alt="Professional Cleaning Services" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2558]/90 via-[#0A2558]/20 to-transparent flex flex-col justify-end p-8">
                  <div className="bg-[#00AEEF] w-12 h-1 mb-4 rounded-full"></div>
                  <p className="text-white font-bold text-2xl mb-2">Dedicated Cleaning Experts</p>
                  <p className="text-slate-200 text-sm leading-relaxed max-w-sm">
                    Delivering spotless results and maintaining the highest standards of hygiene for your peace of mind.
                  </p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#00AEEF] rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#0A2558] rounded-full opacity-20 blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#00AEEF] font-bold tracking-wider uppercase text-sm mb-2">What We Do</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#0A2558] mb-6">
              Comprehensive Cleaning Services
            </h3>
            <p className="text-slate-600 text-lg">
              We offer a wide range of professional cleaning services designed to meet the unique needs of your property, ensuring a clean, safe, and healthy environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              return (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative overflow-hidden rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 group h-full flex flex-col min-h-[320px]"
                >
                  {/* Background Image with Overlay */}
                  <div className="absolute inset-0 z-0 bg-slate-900">
                    <img 
                      src={service.images[0]} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    {/* Removing the blue layer, adding a subtle dark gradient at the bottom so the white text is visible */}
                    <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300"></div>
                  </div>

                  <div className="relative z-10 flex flex-col h-full justify-end items-start text-left">
                    <h4 className="text-2xl font-bold text-white mb-3 drop-shadow-md">{service.title}</h4>
                    <p className="text-slate-200 leading-relaxed text-sm drop-shadow">
                      {service.shortDescription}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0A2558] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="url(#grid)" />
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready for a Cleaner Space?</h2>
          <p className="text-xl text-slate-300 mb-10">
            Contact us today for a free consultation and quote. Let our professionals handle the mess.
          </p>
          <Link to="/contact" className="inline-block bg-[#00AEEF] hover:bg-[#0095cc] text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-[#00AEEF]/40 hover:-translate-y-1">
            Get Your Free Quote
          </Link>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}
