import React from "react";
import Layout from "../../components/Layout";
import { Book, Globe, Zap, ArrowLeft, ExternalLink, GraduationCap, Microscope } from "lucide-react";
import { Link } from "react-router-dom";

const ACADEMIC_PARTNERS = [
  { name: "Stanford HAI", role: "Research Partner", focus: "AI Ethics", desc: "Collaborating on human-centered AI design and bias mitigation in investigation algorithms." },
  { name: "MIT Media Lab", role: "Technical Partner", focus: "Digital Sovereignty", desc: "Exploring decentralized identity and privacy-preserving data sharing for survivors." },
  { name: "Oxford Internet Institute", role: "Policy Partner", focus: "Global Governance", desc: "Researching the impact of Digital Public Goods on international humanitarian law." },
  { name: "University of Lagos", role: "Regional Partner", focus: "Cultural Context", desc: "Developing regional language models and cultural context mapping for our Linguist agent." }
];

const AcademicPartnersPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/partners" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Partners Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Academic Partners
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Advancing the science of human tracking and ethical AI through global research collaboration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {ACADEMIC_PARTNERS.map((partner) => (
            <div key={partner.name} className="p-8 rounded-[32px] space-y-6 bg-[#1A3A2A] border border-[#2A4A35] transition-all hover:scale-[1.02]">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-[#4ECDC4]/10">
                  <GraduationCap size={24} style={{ color: "#4ECDC4" }} />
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
                View Research Publications <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        <div className="p-12 rounded-[40px] space-y-8 bg-[#0F1A14] border border-[#2A4A35]">
           <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-[#4ECDC4]/10">
                 <Microscope size={32} className="text-[#4ECDC4]" />
              </div>
              <div className="space-y-1">
                 <h3 className="text-2xl font-bold text-white">Research Opportunities</h3>
                 <p className="text-[#D4CFC8]">We provide anonymized datasets and API access for academic research.</p>
              </div>
           </div>
           <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Ethical AI", desc: "Studies on algorithm bias, fairness, and human-in-the-loop systems." },
                { title: "Social Impact", desc: "Measuring the effectiveness of decentralized search networks." },
                { title: "Data Privacy", desc: "Researching zero-knowledge proofs for humanitarian data sharing." }
              ].map(item => (
                <div key={item.title} className="p-6 rounded-2xl bg-[#1A3A2A]/50 border border-[#2A4A35] space-y-2">
                   <h4 className="font-bold text-white text-sm">{item.title}</h4>
                   <p className="text-xs text-[#D4CFC8]">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>

        <div className="text-center">
           <p className="text-lg text-[#D4CFC8] mb-8">Are you a researcher interested in collaborating with Missai?</p>
           <Link to="/partners/join" className="px-10 py-4 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold text-lg transition-all hover:scale-105">
              Contact Research Team
           </Link>
        </div>
      </div>
    </Layout>
  );
};

export default AcademicPartnersPage;
