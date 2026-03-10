import React from "react";
import Layout from "../../components/Layout";
import { HelpCircle, Search, ArrowLeft, MessageCircle, PlayCircle, Book, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FAQS = [
  { q: "How do I report a missing person?", a: "Click 'Report a Case' on the dashboard or landing page. Provide the required details, photos, and location. Our agents will activate instantly." },
  { q: "Is Missai available in my country?", a: "Yes, Missai is a global platform. Our agents monitor data in 103 languages across 178 countries." },
  { q: "How are community sightings verified?", a: "Our Verification Agent cross-checks reports against multi-source data, including local NGO input and computer vision analysis." },
  { q: "Can I use Missai for free?", a: "Yes, Missai is free forever for families. Organizational tiers are available for law enforcement and NGOs." }
];

const HelpCenterPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/support" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Support Hub
        </Link>

        <div className="text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            How can we help?
          </h1>
          <div className="relative max-w-2xl mx-auto">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4CFC8]" />
            <input
              type="text"
              placeholder="Search help articles, FAQs, and guides..."
              className="w-full pl-12 pr-6 py-4 rounded-2xl bg-[#1A3A2A] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547] text-lg"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Getting Started", icon: PlayCircle, desc: "New to Missai? Start here for a guided tour." },
            { title: "User Guides", icon: Book, desc: "Detailed manuals for families and contributors." },
            { title: "Community Forum", icon: MessageCircle, desc: "Connect with other users and share advice." }
          ].map(item => (
            <div key={item.title} className="p-8 rounded-3xl bg-[#1A3A2A] border border-[#2A4A35] space-y-4 transition-all hover:scale-[1.02] cursor-pointer group">
               <item.icon size={32} className="text-[#E8C547] group-hover:scale-110 transition-transform" />
               <h3 className="text-xl font-bold text-white">{item.title}</h3>
               <p className="text-sm text-[#D4CFC8]">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="grid gap-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl bg-[#0F1A14] border border-[#2A4A35] space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <HelpCircle size={16} className="text-[#E8C547]" />
                  {faq.q}
                </h4>
                <p className="text-sm text-[#D4CFC8] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 rounded-[40px] text-center space-y-6 bg-[#1A3A2A] border border-[#2A4A35]">
           <h2 className="text-3xl font-bold text-white">Still stuck?</h2>
           <p className="text-[#D4CFC8] max-w-xl mx-auto">Our support team is available 24/7 to assist you with any questions or technical issues.</p>
           <Link to="/support/contact" className="inline-block px-10 py-4 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold text-lg transition-all hover:scale-105">
              Contact Support Team
           </Link>
        </div>
      </div>
    </Layout>
  );
};

export default HelpCenterPage;
