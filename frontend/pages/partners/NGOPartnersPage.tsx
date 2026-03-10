import React from "react";
import Layout from "../../components/Layout";
import { Globe, Heart, Shield, ArrowLeft, ExternalLink, Users } from "lucide-react";
import { Link } from "react-router-dom";

const NGO_PARTNERS = [
  { name: "UNICEF", role: "Venture Fund Partner", focus: "Global Child Protection", desc: "Collaborating on Digital Public Good standards and child safety protocols." },
  { name: "ICMEC", role: "Strategic Advisor", focus: "Missing Children", desc: "Providing expert guidance on investigation methodologies and policy." },
  { name: "Save the Children", role: "Regional Partner", focus: "Conflict Zones", desc: "Utilizing Missai agents to track displaced children in high-risk areas." },
  { name: "IOM", role: "Migration Partner", focus: "Cross-Border Support", desc: "Mapping migration routes and identifying missing persons in transit." }
];

const NGOPartnersPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/partners" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Partners Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            NGO Partners
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Collaborating with the world's leading humanitarian organizations to find the missing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {NGO_PARTNERS.map((partner) => (
            <div key={partner.name} className="p-8 rounded-[32px] space-y-6 bg-[#1A3A2A] border border-[#2A4A35] transition-all hover:scale-[1.02]">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-[#E8C547]/10">
                  <Heart size={24} style={{ color: "#E8C547" }} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#4ECDC4] bg-[#4ECDC4]/10 px-2 py-1 rounded-full">{partner.role}</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "DM Serif Display, serif" }}>{partner.name}</h3>
                <p className="text-xs font-bold text-[#E8C547] uppercase tracking-widest">{partner.focus}</p>
              </div>
              <p className="text-sm text-[#D4CFC8] leading-relaxed">{partner.desc}</p>
              <div className="h-px bg-[#2A4A35]"></div>
              <button className="flex items-center gap-2 text-xs font-bold text-white group">
                View Integration <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        <div className="p-12 rounded-[40px] text-center space-y-8" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
           <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Become an NGO Partner</h2>
           <p className="text-lg max-w-2xl mx-auto" style={{ color: "#D4CFC8" }}>We offer specialized dashboards, volunteer management tools, and high-priority AI agent access for verified NGOs.</p>
           <Link
            to="/partners/join"
            className="inline-block px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            Apply for Partnership
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NGOPartnersPage;
