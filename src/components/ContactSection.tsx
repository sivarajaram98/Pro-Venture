import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-[#00AEEF] font-bold tracking-wider uppercase text-sm mb-2">Get In Touch</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#0A2558] mb-8">
              Contact Pro Cleaning Services
            </h3>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#0A2558]/5 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="text-[#0A2558]" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-[#0A2558] mb-1">Our Location</h4>
                  <p className="text-slate-600 leading-relaxed">
                    E-2-22, Block E, Second Floor, IOI Boulevard,<br />
                    Jalan Kenari 6, Bandar Puchong Jaya,<br />
                    47100 Puchong, Selangor
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#0A2558]/5 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Phone className="text-[#0A2558]" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-[#0A2558] mb-1">Call Us</h4>
                  <p className="text-slate-600 text-lg">018-324 0560</p>
                  <p className="text-sm text-slate-500">Sathisks, Operation Manager</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#0A2558]/5 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Mail className="text-[#0A2558]" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-[#0A2558] mb-1">Email Us</h4>
                  <p className="text-slate-600 text-lg">info.procleaning72@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center h-full min-h-[350px]">
            <div className="w-20 h-20 bg-[#25D366]/10 rounded-full flex items-center justify-center mb-6">
              <MessageCircle className="text-[#25D366] w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-[#0A2558] mb-4">Chat with Us Instantly</h4>
            <p className="text-slate-600 mb-8 max-w-sm">
              Have questions or need a quote? Send us a message on WhatsApp for a quick response from our team.
            </p>
            <a 
              href="https://wa.me/60183240560" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/40 hover:-translate-y-1 flex items-center justify-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
