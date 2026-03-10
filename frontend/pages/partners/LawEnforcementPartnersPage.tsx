import React from "react";
import Layout from "../../components/Layout";
import { Shield, Lock, Network, ArrowLeft, ExternalLink, Zap, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const LE_PARTNERS = [
  { name: "Interpol", role: "Global Integration", focus: "I-24/7 Database", desc: "Direct API integration with the I-24/7 global police communications system for real-time lead sharing." },
  { name: "Europol", role: "Regional Partner", focus: "Cross-Border Crime", desc: "Collaborating on human trafficking pattern detection and multi-national investigation coordination." },
  { name: "National Police Service", role: "Operational Partner", focus: "Local Response", desc: "Providing field-ready intelligence and localized search alerts to national police departments." },
  { name: "Border Control Agencies", role: "Security Partner", focus: "Transit Monitoring", desc: "Utilizing Tracker agents to monitor high-risk border crossing zones and transit hubs." }
];

const LawEnforcementPartnersPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/partners" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Partners Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Law Enforcement Partners
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Secure, high-priority intelligence sharing for national and international police agencies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {LE_PARTNERS.map((partner) => (
            <div key={partner.name} className="p-8 rounded-[32px] space-y-6 bg-[#1A3A2A] border border-[#2A4A35] transition-all hover:scale-[1.02]">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-[#4ECDC4]/10">
                  <Shield size={24} style={{ color: "#4ECDC4" }} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8C547] bg-[#E8C547]/10 px-2 py-1 rounded-full">{partner.role}</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "DM Serif Display, serif" }}>{partner.name}</h3>
                <p className="text-xs font-bold text-[#4ECDC4] uppercase tracking-widest">{partner.focus}</p>
              </div>
              <p className="text-sm text-[#D4CFC8] leading-relaxed">{partner.desc}</p>
              <div className="h-px bg-[#2A4A35]"></div>
              <button className="flex items-center gap-2 text-xs font-bold text-white group">
                Access Law Enforcement Portal <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        <div className="p-12 rounded-[40px] space-y-8 bg-[#0F1A14] border border-[#2A4A35]">
           <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-[#E8C547]/10">
                 <Lock size={32} className="text-[#E8C547]" />
              </div>
              <div className="space-y-1">
                 <h3 className="text-2xl font-bold text-white">Secure Data Standards</h3>
                 <p className="text-[#D4CFC8]">End-to-end encryption and SOC 2 compliance for all agency data.</p>
              </div>
           </div>
           <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Classified Queues", desc: "Private lead queues accessible only to authorized agency personnel." },
                { title: "Forensic Audit", desc: "Immutable logs of all data access and investigative steps." },
                { title: "National Deployment", desc: "Support for on-premise or sovereign cloud deployments." }
              ].map(item => (
                <div key={item.title} className="p-6 rounded-2xl bg-[#1A3A2A]/50 border border-[#2A4A35] space-y-2">
                   <h4 className="font-bold text-white text-sm">{item.title}</h4>
                   <p className="text-xs text-[#D4CFC8]">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>

        <div className="text-center">
           <p className="text-lg text-[#D4CFC8] mb-8">Ready to integrate your agency with the Missai network?</p>
           <button className="px-10 py-4 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold text-lg transition-all hover:scale-105">
              Request Agency Access
           </button>
        </div>
      </div>
    </Layout>
  );
};

export default LawEnforcementPartnersPage;
