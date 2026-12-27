import React from 'react';
import { ShieldCheck, FileText } from 'lucide-react';
import { useBrand } from '../context/BrandContext';

interface PolicyPageProps {
  mode: 'privacy' | 'terms';
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ mode }) => {
  const { settings } = useBrand();

  const isPrivacy = mode === 'privacy';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-10">
      
      {/* Header */}
      <div className="text-center pb-8 border-b border-black/10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
          Legal & Governance
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0D0D0D] mt-2">
          {isPrivacy ? 'Privacy & Data Policy' : 'Terms & Conditions of Service'}
        </h1>
        <p className="text-xs text-[#0D0D0D]/60 mt-3">
          Last updated: October 2026 · {settings.brandName} (Accra, Ghana)
        </p>
      </div>

      <div className="bg-white p-8 sm:p-10 rounded-lg border border-black/10 shadow-xs space-y-8 text-xs text-[#0D0D0D]/80 leading-relaxed font-sans">
        
        {isPrivacy ? (
          <>
            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                1. Information We Collect
              </h2>
              <p>
                When you browse our storefront, save items to your wishlist, or initiate purchase orders, we collect only the minimal information necessary to facilitate your commerce experience:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Customer Order Details:</strong> Name, delivery suburb/location, contact phone, and garment variant selections provided when submitting orders.</li>
                <li><strong>Local Session Data:</strong> Your shopping bag contents and saved wishlist pieces stored locally in your browser storage.</li>
                <li><strong>Voluntary Subscriptions:</strong> Your email address if you voluntarily subscribe to our "Be First to Know" atelier release newsletter.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                2. Use of WhatsApp for Commerce
              </h2>
              <p>
                TM Brand utilizes WhatsApp Business ({settings.whatsappDisplayNumber}) as its primary sales and consultation channel. When you click "Submit Order via WhatsApp", your formatted order details are transmitted via your own WhatsApp application directly to our verified business account. We do not sell or disclose your phone number or conversation logs to third-party advertisers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                3. Payment Information & Security
              </h2>
              <p>
                Our web storefront does not process, store, or solicit credit card numbers or banking passwords. All payment transactions (via Mobile Money or Ghanaian bank wire) are confirmed directly with our sales team via WhatsApp, maintaining direct client discretion.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                4. Data Protection Compliance
              </h2>
              <p>
                We adhere to the provisions of Ghana's Data Protection Act, 2012 (Act 843). You may request the deletion of your contact records or unsubscribe from release notifications at any time by contacting our support desk.
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing this website, placing inquiries, or initiating purchases with {settings.brandName}, you agree to be bound by these Terms and Conditions. If you do not agree, you may refrain from using the storefront.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                2. Pricing and Currency Denomination
              </h2>
              <p>
                All prices displayed on this storefront are denominated in Ghanaian Cedis (GHS). We reserve the right to adjust prices for future production runs without prior notice. An order is deemed binding only after stock availability and delivery fees have been mutually confirmed via our official WhatsApp sales channel.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                3. Order Inquiries & WhatsApp Sales
              </h2>
              <p>
                Submitting an order through our website initiates a sales enquiry with our atelier concierge. It does not constitute a completed financial charge until payment is verified via approved Mobile Money or bank transfer accounts provided by our team.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                4. Intellectual Property
              </h2>
              <p>
                The interlocking TM monogram crest, brand marks, apparel designs, photography, copy, and layout are the exclusive intellectual property of TM Brand. Unauthorized reproduction, modification, or commercial exploitation is strictly prohibited.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                5. Governing Law
              </h2>
              <p>
                These terms are governed and construed in accordance with the laws of the Republic of Ghana, and disputes shall be subject to the jurisdiction of the courts of Accra, Ghana.
              </p>
            </section>
          </>
        )}

      </div>
    </div>
  );
};
