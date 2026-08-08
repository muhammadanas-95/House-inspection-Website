import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-grow"
    >
      {/* Hero Section */}
      <div className="bg-white py-12 px-6 md:px-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">Contact Our Experts</h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Have questions about a potential home or need to schedule a professional inspection? We're here to provide the clarity you need.
          </p>
        </div>
      </div>

      {/* Contact Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input className="rounded-lg border-slate-300 focus:ring-primary focus:border-primary" placeholder="John Doe" type="text" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-slate-700">Email Address</label>
                    <input className="rounded-lg border-slate-300 focus:ring-primary focus:border-primary" placeholder="john@example.com" type="email" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                    <input className="rounded-lg border-slate-300 focus:ring-primary focus:border-primary" placeholder="(555) 000-0000" type="tel" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-slate-700">Property Address</label>
                    <input className="rounded-lg border-slate-300 focus:ring-primary focus:border-primary" placeholder="123 Maple St" type="text" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">Your Message</label>
                  <textarea className="rounded-lg border-slate-300 focus:ring-primary focus:border-primary" placeholder="How can we help you today?" rows={4}></textarea>
                </div>
                <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all shadow-md flex items-center justify-center gap-2">
                  <Send size={18} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>

          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone</p>
                  <p className="text-slate-900 font-semibold">(555) 123-4567</p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</p>
                  <p className="text-slate-900 font-semibold">info@safehome.com</p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Office</p>
                  <p className="text-slate-900 font-semibold">123 Inspector Lane, Suite 100</p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hours</p>
                  <p className="text-slate-900 font-semibold">Mon-Sat: 8am - 6pm</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-[300px] relative group">
              <img 
                src="https://picsum.photos/seed/map/800/600" 
                alt="Map location" 
                className="w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10">
                <div className="text-center p-6 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/20">
                  <MapPin size={40} className="text-primary mx-auto mb-2" />
                  <p className="text-slate-900 font-bold">SafeHome Inspections HQ</p>
                  <p className="text-slate-500 text-sm">Cityville, State</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
