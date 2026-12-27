import React, { useState } from 'react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQPage: React.FC = () => {
  const { settings } = useBrand();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'How do I place an order through WhatsApp Business?',
      answer:
        'Select your desired garments, sizes, and colours from our shop catalogue, add them to your shopping bag, and click "Submit Order via WhatsApp". You will enter your name and delivery location, and our website will automatically generate a consolidated, itemized order summary sent directly to our official WhatsApp sales desk at +233 53 516 1604.'
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'All orders are processed through direct arrangement with our sales concierge via WhatsApp. We accept Mobile Money (MTN MoMo, Telecel Cash, AirtelTigo Money) and direct Ghanaian bank transfers. Payment instructions and verification details are provided in your WhatsApp chat once stock availability is confirmed.'
    },
    {
      question: 'How does delivery work in Accra and across Ghana?',
      answer:
        'For customers within Accra (East Legon, Cantonments, Airport, Osu, Tema, Spintex, etc.), same-day or next-day courier dispatch is available. For other regions in Ghana (Kumasi, Takoradi, Sunyani, Tamale, Cape Coast), delivery is handled via reliable intercity parcel services (typically 1–2 business days).'
    },
    {
      question: 'Are all prices listed in Ghana Cedis (GHS)?',
      answer:
        'Yes. All product prices, line totals, and order subtotals are denominated strictly in Ghanaian cedis (GHS), reflecting our authentic home base in Accra.'
    },
    {
      question: 'Can I exchange my garment if the size does not fit?',
      answer:
        'Yes. We offer size exchanges within 3 business days of delivery, provided the garment is unworn, unwashed, and retains all original TM crest tags and packaging. Contact our WhatsApp support team with your order code to arrange an exchange.'
    },
    {
      question: 'How should I care for my TM heavyweight cotton and wool pieces?',
      answer:
        'For our 240gsm and 280gsm combed cotton polo shirts and t-shirts, wash in cold water inside out and lay flat to dry to preserve collar structure and gold crest embroidery. For our tailored outerwear and trousers, professional dry cleaning is recommended.'
    },
    {
      question: 'Can I book a private fitting appointment at your Accra atelier?',
      answer:
        'Yes. Private appointments are available for discerning clients who wish to view new collections in person or commission custom tailored pieces. Please send us a message on WhatsApp at +233 53 516 1604 to schedule an appointment.'
    }
  ];

  const whatsappDirectUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello TM Brand, I have a question regarding an order or product.'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-12">
      
      {/* Header */}
      <div className="text-center pb-8 border-b border-black/10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
          Help & Inquiries
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0D0D0D] mt-2">
          Frequently Asked Questions
        </h1>
        <p className="text-xs text-[#0D0D0D]/70 mt-3 max-w-lg mx-auto leading-relaxed">
          Everything you need to know about our products, sizing, delivery across Ghana, and WhatsApp purchasing.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-white rounded-lg border border-black/10 overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-black/2 transition-colors"
              >
                <span className="font-editorial text-lg font-bold text-[#0D0D0D]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#004D3A] transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="p-5 pt-0 text-xs text-[#0D0D0D]/80 leading-relaxed border-t border-black/5 font-sans">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Still Have Questions Box */}
      <div className="p-8 bg-[#004D3A] text-white rounded-lg text-center space-y-4">
        <h3 className="font-editorial text-2xl font-bold">
          Have an Unanswered Question?
        </h3>
        <p className="text-xs text-white/80 max-w-md mx-auto leading-relaxed">
          Our atelier concierge is available on WhatsApp Business to assist with any custom sizing, delivery queries, or material questions.
        </p>
        <div className="pt-2">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[#C8A35B] hover:bg-[#d8b56f] text-[#0D0D0D] text-xs font-bold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp ({settings.whatsappDisplayNumber})</span>
          </a>
        </div>
      </div>

    </div>
  );
};
