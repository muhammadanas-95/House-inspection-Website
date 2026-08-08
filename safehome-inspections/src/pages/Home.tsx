import React from 'react';
import { motion } from 'motion/react';
import { Shield, History, Users, ArrowRight, CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1"
    >
      {/* Hero Section */}
      <section className="relative w-full min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920" 
            alt="Modern luxury house" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/50 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-black text-white leading-tight mb-8 tracking-tight"
            >
              Professional Home Inspection Services You Can Trust
            </motion.h1>
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-slate-100 mb-12 leading-relaxed font-medium"
            >
              Certified inspectors providing detailed, comprehensive reports for your total peace of mind. Protect your investment today.
            </motion.p>
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 mb-20"
            >
              <Link to="/contact" className="bg-accent hover:bg-accent/90 text-white px-10 py-5 rounded-xl font-bold text-xl shadow-2xl transition-all active:scale-95">
                Book Inspection
              </Link>
              <Link to="/services" className="border-2 border-white/30 bg-white/10 backdrop-blur-md hover:bg-white hover:text-primary text-white px-10 py-5 rounded-xl font-bold text-xl transition-all active:scale-95">
                View Services
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: Shield, label: "Certified", sub: "Inspectors" },
                { icon: History, label: "10+ Years", sub: "Experience" },
                { icon: Users, label: "5000+", sub: "Homes Inspected" }
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-4 bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/10">
                  <badge.icon className="text-accent" size={32} />
                  <div>
                    <p className="text-white font-black text-lg">{badge.label}</p>
                    <p className="text-white/70 text-sm font-bold uppercase tracking-widest">{badge.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-20 items-center">
            <div className="w-full md:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800" 
                alt="Inspector at work" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 bg-primary p-10 rounded-3xl hidden lg:block shadow-2xl">
                <p className="text-white text-5xl font-black mb-1">15+</p>
                <p className="text-white/70 text-sm font-bold uppercase tracking-widest">Awards Won</p>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-primary font-black tracking-[0.2em] uppercase text-sm mb-6 block">About Our Company</span>
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-slate-900 tracking-tight">We Provide Peace of Mind For Homeowners</h2>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                With over a decade of experience, we have become the leading choice for home inspections in the region. We pride ourselves on our meticulous attention to detail and our commitment to helping buyers and sellers make informed decisions.
              </p>
              <ul className="space-y-6 mb-12">
                {[
                  "Comprehensive Digital Reports with Photos",
                  "24-Hour Report Turnaround",
                  "Advanced Thermal Imaging Technology"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-700 font-bold text-lg">
                    <CheckCircle className="text-accent" size={24} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl inline-block">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Our Simple 5-Step Process</h2>
            <p className="text-slate-500 text-xl font-medium">We make home inspection easy, transparent, and fast.</p>
          </div>
          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1.5 bg-primary/5 -translate-y-1/2 hidden lg:block rounded-full"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12">
              {[
                { step: 1, title: "Schedule", desc: "Book online or call our friendly team." },
                { step: 2, title: "Evaluation", desc: "A certified inspector performs a site visit." },
                { step: 3, title: "Analysis", desc: "Thorough review of all inspection data." },
                { step: 4, title: "Report", desc: "Receive your digital report within 24 hours." },
                { step: 5, title: "Consultation", desc: "Review findings with your inspector." }
              ].map((item, i) => (
                <div key={i} className="relative z-10 text-center group">
                  <div className="size-20 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-8 font-black text-2xl shadow-xl ring-8 ring-white group-hover:bg-accent transition-all duration-300 group-hover:scale-110">
                    {item.step}
                  </div>
                  <h4 className="font-black text-xl mb-3 text-slate-900">{item.title}</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">What Our Clients Say</h2>
            <div className="flex justify-center gap-1 text-accent mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
            </div>
            <p className="text-slate-500 text-xl font-medium">Over 2,000 five-star reviews from happy homeowners.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Sarah Johnson", role: "Home Buyer", text: "The report was incredibly detailed and easy to understand. It saved us from making a very expensive mistake on our first home purchase!" },
              { name: "David Miller", role: "Property Seller", text: "I had a pre-listing inspection done and it helped me fix minor issues before the house hit the market. Sold in 3 days above asking!" },
              { name: "Emily Chen", role: "Real Estate Agent", text: "I always recommend SafeHome to my clients. They are professional, punctual, and their reports are the best in the industry." }
            ].map((review, i) => (
              <div key={i} className="bg-slate-50 p-10 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-5 mb-8">
                  <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xl">
                    {review.name[0]}
                  </div>
                  <div>
                    <h5 className="font-black text-slate-900 text-lg">{review.name}</h5>
                    <p className="text-xs text-slate-400 uppercase font-black tracking-widest">{review.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 text-lg italic leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 100 L100 0 L100 100 Z" fill="white"></path>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Schedule Your Home Inspection Today</h2>
          <p className="text-xl text-slate-200 mb-12 max-w-2xl mx-auto font-medium">
            Don't leave your biggest investment to chance. Get a professional inspection and move forward with confidence.
          </p>
          <Link to="/contact" className="bg-accent hover:bg-accent/90 text-white px-12 py-6 rounded-2xl font-black text-2xl shadow-2xl transition-all active:scale-95 inline-block">
            Book Your Inspection Now
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
