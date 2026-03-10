import React from "react";
import Layout from "../../components/Layout";
import { Cpu, Globe, Zap, ArrowLeft, ExternalLink, Database, Link2 } from "lucide-react";
import { Link } from "react-router-dom";

const TECH_PARTNERS = [
  { name: "Google Cloud", role: "Infrastructure", focus: "Scalable Compute", desc: "Providing the GPU-powered compute resources required for our Vision and Intelligence agents." },
  { name: "Firecrawl", role: "Data Intelligence", focus: "Web Mapping", desc: "Our core partner for ethical web crawling and real-time discovery of missing person mentions." },
  { name: "Polygon / Base", role: "Blockchain", focus: "Layer 2 Networks", desc: "Sustainable, low-gas blockchain infrastructure for immutable case records and MISS token utility." },
  { name: "Satellite Imagery Corp", role: "Geospatial", focus: "Remote Sensing", desc: "Providing high-resolution satellite data for terrain analysis in remote disappearance cases." }
];

const TechnologyPartnersPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/partners" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Partners Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Technology Partners
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Building the investigation infrastructure of the future with global tech leaders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TECH_PARTNERS.map((partner) => (
            <div key={partner.name} className="p-8 rounded-[32px] space-y-6 bg-[#1A3A2A] border border-[#2A4A35] transition-all hover:scale-[1.02]">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-[#E8C547]/10">
                  <Cpu size={24} style={{ color: "#E8C547" }} />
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
                Technical Case Study <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        <div className="p-12 rounded-[40px] space-y-12 bg-[#0F1A14] border border-[#2A4A35]">
           <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Our Tech Stack</h2>
              <p className="text-[#D4CFC8]">Built with modern, scalable, and open-source technologies.</p>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { title: "Frontend", tech: "React / Vite / Tailwind" },
                { title: "Backend", tech: "Encore / TypeScript" },
                { title: "Blockchain", tech: "Solidity / Ethers.js" },
                { title: "AI Agents", tech: "LangChain / OpenAI / Anthropic" }
              ].map(item => (
                <div key={item.title} className="space-y-2 text-center">
                   <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#E8C547]">{item.title}</h4>
                   <p className="text-sm text-white font-mono">{item.tech}</p>
                </div>
              ))}
           </div>
        </div>

        <div className="text-center">
           <p className="text-lg text-[#D4CFC8] mb-8">Want to become a technology partner or sponsor?</p>
           <Link to="/partners/join" className="px-10 py-4 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold text-lg transition-all hover:scale-105">
              Contact Tech Team
           </Link>
        </div>
      </div>
    </Layout>
  );
};

export default TechnologyPartnersPage;
