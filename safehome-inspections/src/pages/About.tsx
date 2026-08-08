import React from 'react';
import { motion } from 'motion/react';
import { Shield, Eye, Ruler, Zap, Droplets, Thermometer, Home, BadgeCheck, FileText, Cpu, ZapIcon } from 'lucide-react';

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1"
    >
      {/* Hero Section */}
      <section className="relative w-full h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-primary/60 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1920" 
          alt="Modern home" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">About SafeHome</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-medium">Ensuring peace of mind for homeowners through decades of technical expertise.</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 tracking-tight">Our Story & Commitment</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              With over 20 years of experience in the construction and inspection industry, we prioritize your family's safety above all else. Our journey began with a simple goal: to provide peace of mind during one of life's biggest investments.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              We understand that a home is more than just a building; it's where memories are made. That's why we treat every inspection as if we were evaluating a home for our own family.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 gap-6">
            <div className="flex gap-5 p-8 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-xl h-fit">
                <Shield className="text-primary" size={32} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Our Mission</h3>
                <p className="text-slate-500 leading-relaxed">To help every home buyer make informed, confident decisions through thorough and unbiased property evaluations.</p>
              </div>
            </div>
            <div className="flex gap-5 p-8 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-xl h-fit">
                <Eye className="text-primary" size={32} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2 text-slate-900">Our Vision</h3>
                <p className="text-slate-500 leading-relaxed">To be the most trusted and technologically advanced provider of property inspection services in the region.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="bg-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">Our Core Expertise</h2>
            <p className="text-slate-500 max-w-xl mx-auto text-lg">We specialize in comprehensive evaluations of all major home systems to ensure total safety.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { icon: Ruler, label: "Structural" },
              { icon: Zap, label: "Electrical" },
              { icon: Droplets, label: "Plumbing" },
              { icon: Thermometer, label: "HVAC" },
              { icon: Home, label: "Roofing" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl text-center border border-slate-200 shadow-sm hover:border-primary transition-all group"
              >
                <item.icon className="text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" size={36} />
                <h4 className="font-bold text-xs uppercase tracking-widest text-slate-900">{item.label}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">Why Choose SafeHome?</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: BadgeCheck, title: "Certified Inspectors", desc: "InterNACHI certified professionals with decades of combined site experience." },
            { icon: FileText, title: "Detailed Reports", desc: "Digital reports with high-res photos, videos, and easy-to-read summaries." },
            { icon: Cpu, title: "Advanced Tools", desc: "Using thermal imaging, moisture meters, and drones for thorough checks." },
            { icon: ZapIcon, title: "Fast Delivery", desc: "Full digital report delivered within 24 hours of the inspection completion." }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors">
                <item.icon className="text-primary" size={36} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-slate-900">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight">Ready to secure your investment?</h2>
          <p className="text-white/80 mb-12 text-lg font-medium">Join thousands of happy homeowners who trusted us with their property evaluation.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-xl active:scale-95">Schedule Inspection</button>
            <button className="border-2 border-white/30 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all active:scale-95">View Sample Report</button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
