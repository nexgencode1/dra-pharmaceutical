'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import Link from 'next/link';

export default function FaqSection({ faqs, whatsappNumber }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  const defaultFaqs = [
    {
      question: 'What is DRA PHARMACEUTICAL and its core division?',
      answer: 'DRA PHARMACEUTICAL is a premier healthcare brand operating under the division of Starzac Formulation. We specialize in producing WHO-GMP compliant formulations including Dranac-Forte TC, Lactaloss-DSF, and D-P, distributing across major clinical networks in India.',
    },
    {
      question: 'Where is the Head Office located and how can I contact for inquiries?',
      answer: 'Our Head Office is at Ashok Nagar, Manjhanpur, Kaushambi, Uttar Pradesh - 212207, situated right in front of Naveen Mandi, Ashok Nagar. You can call or WhatsApp our official inquiry helpline at +91-8858576367.',
    },
    {
      question: 'Where are the products manufactured?',
      answer: 'Our state-of-the-art registered manufacturing facility is located at Wadhawa Nagar, SCF-2 First Floor, Near Hotel Sangam, Dhakoli, Zirakpur, SAS Nagar, Punjab - 140603 (Contact: +91-9452576367).',
    },
    {
      question: 'Who is the Super Stockist for DRA Pharmaceutical products?',
      answer: 'Sandra Pharma is our designated Super Stockist, overseeing primary distribution, warehouse operations, and rapid delivery to distributors, retail pharmacies, and hospitals.',
    },
    {
      question: 'Who are the key executive leaders at DRA Pharmaceutical?',
      answer: 'Our company is led by Director Sharvan Singh (Direct Phone: +91-9452576367) and General Manager Kuvar Singh (Direct Phone: +91-8400204550). You can reach them directly for institutional or distribution inquiries.',
    },
  ];

  const items = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Clear answers regarding our pharmaceutical products, manufacturing facilities, and super stockist distribution.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.id || idx}
                className={`border rounded-xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-blue-300 bg-blue-50/20 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base focus:outline-none"
                >
                  <span className={`${isOpen ? 'text-blue-900 font-bold' : 'text-slate-800'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Have more questions banner */}
        <div className="mt-10 p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-slate-900">Have a specific medical or franchise query?</h4>
            <p className="text-xs text-slate-500">Our customer support and executive team are ready to assist you.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
