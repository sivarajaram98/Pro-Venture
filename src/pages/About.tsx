import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { CheckCircle2, Award } from 'lucide-react';

const specializations = [
  'Flooring Work',
  'Polishing and Refurbish',
  'Glass Cleaning',
  'Painting Work'
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us - Pro Cleaning Services</title>
        <meta name="description" content="Learn more about Pro Cleaning Services, your trusted partner for a spotless environment in Selangor." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden bg-[#0A2558]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585421514738-01798e348b17?q=80&w=2070&auto=format&fit=crop" 
            alt="About Us" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A2558] to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Your Trusted Partner for a Spotless Environment
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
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
                Dedicated to Excellence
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
    </>
  );
}
