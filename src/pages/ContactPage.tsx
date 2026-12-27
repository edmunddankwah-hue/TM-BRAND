import React, { useState } from 'react';
import { MessageSquare, Mail, MapPin, Clock, Send, Check, Phone } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const { settings } = useBrand();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Order & Sizing Inquiry');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const whatsappDirectUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello TM Brand, I would like to make an inquiry with your customer support and atelier team.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const fullMsg = `Hello TM Brand,\n\nInquiry from: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`;
    const url = buildWhatsAppUrl(settings.whatsappNumber, fullMsg);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentNotice(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto pb-8 border-b border-black/10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
          Client Services & Atelier
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0D0D0D] mt-2">
          Contact TM Brand
        </h1>
        <p className="text-xs text-[#0D0D0D]/70 mt-3 leading-relaxed">
          For order inquiries, bespoke tailoring, delivery confirmations, or private showroom appointments in Accra.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Direct WhatsApp Channels & Details (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Direct WhatsApp Box */}
          <div className="bg-[#004D3A] text-white p-8 rounded-lg shadow-sm space-y-4">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8A35B] font-bold block">
              Primary Sales Channel
            </span>
            <h2 className="font-editorial text-2xl font-bold">
              Direct WhatsApp Atelier
            </h2>
            <p className="text-xs text-white/80 leading-relaxed font-sans">
              Our direct WhatsApp sales desk is the fastest way to confirm garment availability, dispatch within Accra, or request custom alterations.
            </p>
            <div className="pt-2">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#C8A35B] hover:bg-[#d8b56f] text-[#0D0D0D] font-bold text-xs uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message {settings.whatsappDisplayNumber}</span>
              </a>
            </div>
          </div>

          {/* Location & Atelier Hours */}
          <div className="bg-white p-6 rounded-lg border border-black/10 space-y-4 text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#004D3A] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-[#0D0D0D] uppercase tracking-wider">
                  Showroom & Design Studio
                </h3>
                <p className="text-[#0D0D0D]/70 mt-1 leading-relaxed">
                  Accra, Greater Accra Region, Ghana.<br />
                  Private showroom previews and fitting appointments available by advance WhatsApp booking.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-black/5">
              <Clock className="w-5 h-5 text-[#004D3A] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-[#0D0D0D] uppercase tracking-wider">
                  Operating Hours
                </h3>
                <p className="text-[#0D0D0D]/70 mt-1 leading-relaxed">
                  Monday – Friday: 9:00 AM – 7:00 PM GMT<br />
                  Saturday: 10:00 AM – 6:00 PM GMT<br />
                  Sunday: Closed (Atelier Rest)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-black/5">
              <Phone className="w-5 h-5 text-[#004D3A] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-[#0D0D0D] uppercase tracking-wider">
                  Direct Line
                </h3>
                <p className="text-[#0D0D0D]/70 mt-1 tabular-nums font-semibold">
                  {settings.whatsappDisplayNumber}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Inquiry Message Form (lg:col-span-7) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-xs">
          <div className="pb-4 border-b border-black/10 mb-6">
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              Send an Atelier Inquiry
            </h2>
            <p className="text-xs text-[#0D0D0D]/70 mt-1">
              Submit your inquiry and connect instantly with our concierge via WhatsApp.
            </p>
          </div>

          {sentNotice && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-md text-xs text-emerald-900 flex items-center gap-2">
              <Check className="w-4 h-4 text-[#004D3A] shrink-0" />
              <span>Inquiry prepared and forwarded to WhatsApp desk.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Samuel Adjei"
                  className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2.5 text-xs text-[#0D0D0D] placeholder-black/35 focus:outline-none focus:border-[#004D3A]"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. samuel@example.com"
                  className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2.5 text-xs text-[#0D0D0D] placeholder-black/35 focus:outline-none focus:border-[#004D3A]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2.5 text-xs text-[#0D0D0D] focus:outline-none focus:border-[#004D3A]"
              >
                <option value="Order & Sizing Inquiry">Order & Sizing Inquiry</option>
                <option value="Accra Delivery Status">Accra Delivery Status</option>
                <option value="Custom Bespoke Commission">Custom Bespoke Commission</option>
                <option value="Private Showroom Appointment">Private Showroom Appointment</option>
                <option value="Wholesale / Editorial Partnership">Wholesale / Editorial Partnership</option>
              </select>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Your Message *
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your inquiry, sizing questions, or order requirements..."
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2.5 text-xs text-[#0D0D0D] placeholder-black/35 focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#004D3A] hover:bg-[#083628] text-white font-bold text-xs uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Send className="w-4 h-4 text-[#C8A35B]" />
                <span>Forward Inquiry to WhatsApp Desk</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};
