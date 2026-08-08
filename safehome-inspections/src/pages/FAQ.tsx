import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Search, MessageCircle, Phone } from 'lucide-react';

const faqs = [
  {
    question: "What is a home inspection?",
    answer: "A home inspection is a non-invasive, visual examination of the accessible areas of a residential property. It is designed to identify observed material defects within specific components of the home, such as the roof, HVAC systems, plumbing, electrical, and structural integrity."
  },
  {
    question: "How long does it take?",
    answer: "The duration of an inspection typically ranges from 2 to 4 hours, depending on the size, age, and condition of the property. Larger estates or homes with additional features like pools or guest houses may take longer."
  },
  {
    question: "Do I receive a report?",
    answer: "Yes, you will receive a comprehensive, easy-to-read digital report within 24 hours of the inspection. Our reports include detailed descriptions, high-quality photos, and professional recommendations for any issues found."
  },
  {
    question: "Can buyers attend?",
    answer: "Absolutely. We highly encourage buyers to attend the inspection. This allows you to walk through the home with the inspector, ask questions, and gain a better understanding of the property's condition and maintenance needs."
  },
  {
    question: "What does the report include?",
    answer: "The report covers all major systems of the house including structure, exterior, roofing, plumbing, electrical, heating, cooling, interiors, insulation, and ventilation. It categorizes findings into safety concerns, major defects, and maintenance items for clear prioritization."
  }
];

export default function FAQ() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex-1"
    >
      <main className="flex flex-1 justify-center py-10 px-4 sm:px-10 lg:px-40">
        <div className="max-w-[960px] flex-1">
          {/* Hero Section */}
          <div className="flex flex-wrap justify-between gap-3 mb-8">
            <div className="flex min-w-72 flex-col gap-3">
              <h1 className="text-slate-900 text-4xl font-black leading-tight tracking-tight">Frequently Asked Questions</h1>
              <p className="text-slate-600 text-lg font-normal leading-normal">Everything you need to know about our home inspection process, reporting, and what to expect on inspection day.</p>
            </div>
          </div>

          {/* FAQ Accordion Section */}
          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <details key={index} className="group flex flex-col rounded-xl border border-slate-200 bg-white px-6 py-4" open={index === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                  <p className="text-slate-900 text-lg font-semibold leading-normal">{faq.question}</p>
                  <div className="text-primary group-open:rotate-180 transition-transform duration-200">
                    <ChevronDown size={24} />
                  </div>
                </summary>
                <div className="text-slate-600 text-base font-normal leading-relaxed pt-2 pb-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          {/* Call to Action Section */}
          <div className="flex flex-col items-center justify-center gap-6 px-4 py-16 mt-12 bg-primary/5 rounded-xl border border-primary/10">
            <div className="flex flex-col gap-2 text-center max-w-[720px]">
              <h2 className="text-slate-900 text-3xl font-bold leading-tight md:text-4xl md:font-black">
                Still have questions?
              </h2>
              <p className="text-slate-600 text-base font-normal leading-normal">Our expert team is here to help you feel confident and secure in your home purchase decisions.</p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center w-full">
              <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold hover:opacity-90 transition-opacity gap-2">
                <MessageCircle size={20} />
                <span>Contact Us</span>
              </button>
              <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-white text-slate-900 border border-slate-200 text-base font-bold hover:bg-slate-50 transition-colors gap-2">
                <Phone size={20} />
                <span>Call (555) 123-4567</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </motion.div>
  );
}
