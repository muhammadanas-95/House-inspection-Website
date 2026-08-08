import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Clock, Award, ShoppingCart, Tag, Ruler, ShieldCheck, Droplets, Zap, Home as HomeIcon, Settings } from 'lucide-react';

export default function Services() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1"
    >
      {/* Hero Section */}
      <section className="bg-white py-16 md:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-primary text-4xl md:text-6xl font-black leading-tight tracking-tight mb-8">Expert Property Inspection Services</h1>
            <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-medium">We provide thorough, professional inspections to give you complete confidence in your property decisions. Our detailed reports cover every corner of your home.</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 gap-16">
          {/* Service: Full Home Inspection */}
          <div className="flex flex-col lg:flex-row bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden group">
            <div className="lg:w-2/5 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1000" 
                alt="Full Home Inspection" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-primary mb-3">
                  <Award size={20} />
                  <span className="text-sm font-black uppercase tracking-widest">Premium Service</span>
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Full Home Inspection</h2>
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">A comprehensive, top-to-bottom assessment of the property's physical structure and mechanical systems. Ideal for current homeowners or long-term safety checks.</p>
                <div className="grid md:grid-cols-2 gap-6 mb-10">
                  <ul className="space-y-3">
                    {["Foundation & Structure", "Roof & Attic", "Exterior Walls"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                        <CheckCircle className="text-green-500" size={20} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-3">
                    {["HVAC Systems", "Interior Fixtures", "Grading & Drainage"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                        <CheckCircle className="text-green-500" size={20} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-slate-100">
                <div className="flex gap-10">
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-black tracking-widest mb-1">Duration</p>
                    <p className="text-lg font-bold text-slate-900">3-5 Hours</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-black tracking-widest mb-1">Main Benefit</p>
                    <p className="text-lg font-bold text-slate-900">Total Peace of Mind</p>
                  </div>
                </div>
                <button className="bg-primary text-white px-10 py-3.5 rounded-xl font-bold text-base shadow-lg hover:bg-opacity-90 transition-all active:scale-95">Book Now</button>
              </div>
            </div>
          </div>

          {/* Three Column Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { icon: ShoppingCart, title: "Pre-Purchase", desc: "Essential for buyers before closing. We identify hidden defects that could cost you thousands later.", duration: "3 Hours", benefit: "Negotiation Power" },
              { icon: Tag, title: "Pre-Listing", desc: "For sellers who want a smooth transaction. Identify issues early to fix them before putting the home on the market.", duration: "2.5 Hours", benefit: "Faster Sale" },
              { icon: Ruler, title: "New Construction", desc: "Phased inspections during building or a final walkthrough to ensure the builder met all standards.", duration: "Varies", benefit: "Build Quality" }
            ].map((service, i) => (
              <div key={i} className="bg-white rounded-2xl p-10 shadow-lg border border-slate-200 flex flex-col hover:border-primary transition-colors group">
                <service.icon className="text-primary mb-6 group-hover:scale-110 transition-transform" size={48} />
                <h3 className="text-2xl font-black mb-4 text-slate-900 tracking-tight">{service.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed flex-grow">{service.desc}</p>
                <div className="space-y-3 mb-10 pt-6 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs font-black text-slate-400 uppercase tracking-widest">
                    <span>Duration</span>
                    <span className="text-slate-900">{service.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-black text-slate-400 uppercase tracking-widest">
                    <span>Key Benefit</span>
                    <span className="text-slate-900">{service.benefit}</span>
                  </div>
                </div>
                <button className="w-full border-2 border-primary text-primary py-3.5 rounded-xl font-bold text-base hover:bg-primary hover:text-white transition-all active:scale-95">Details</button>
              </div>
            ))}
          </div>

          {/* Specialized Inspections Section */}
          <div className="pt-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12 flex items-center gap-4 tracking-tight">
              <Settings className="text-primary" size={40} />
              <span>Specialized System Inspections</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { 
                  title: "Roof Inspection", 
                  img: "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=800",
                  desc: "Detailed drone and manual assessment of shingles, flashing, gutters, and structural integrity.",
                  details: ["Coverage: Chimneys, vents, skylights", "Duration: 1 Hour", "Benefit: Early leak detection"]
                },
                { 
                  title: "Electrical System", 
                  img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
                  desc: "Testing of panels, grounding, GFCI outlets, and wiring safety to prevent fire hazards.",
                  details: ["Coverage: Service panel, wiring, switches", "Duration: 1.5 Hours", "Benefit: Fire safety compliance"]
                },
                { 
                  title: "Plumbing & Water", 
                  img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
                  desc: "Verification of pipes, water pressure, heater function, and drainage efficiency.",
                  details: ["Coverage: Supply lines, drains, heaters", "Duration: 1 Hour", "Benefit: Flood prevention"]
                }
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-6 group">
                  <div className="h-56 rounded-2xl overflow-hidden shadow-md relative">
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10"></div>
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-3 text-slate-900 tracking-tight">{item.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">{item.desc}</p>
                    <ul className="text-xs space-y-2 text-slate-500 font-semibold uppercase tracking-widest">
                      {item.details.map((detail, j) => (
                        <li key={j}>• {detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8 tracking-tight">Ready for a thorough inspection?</h2>
          <p className="text-xl mb-12 text-slate-400 font-medium">Contact us today to schedule your service. Same-day reporting and online booking available.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-white text-slate-900 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-2xl active:scale-95">Schedule Now</button>
            <button className="border-2 border-white/20 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all active:scale-95">View Sample Report</button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
