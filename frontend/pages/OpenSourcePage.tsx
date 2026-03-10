import React from "react";
import Layout from "../components/Layout";
import { Github, Star, GitFork, Users, Shield, Globe, Cpu, Book, MessageCircle, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const OpenSourcePage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-24">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Open Source Hub
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Missai is a Digital Public Good (DPG) built by the community, for the community. Every line of code is open for audit and contribution.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-8 rounded-3xl space-y-2" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>1.2k</div>
            <div className="text-xs uppercase tracking-widest font-bold" style={{ color: "#D4CFC8" }}>GitHub Stars</div>
          </div>
          <div className="p-8 rounded-3xl space-y-2" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>150+</div>
            <div className="text-xs uppercase tracking-widest font-bold" style={{ color: "#D4CFC8" }}>Contributors</div>
          </div>
          <div className="p-8 rounded-3xl space-y-2" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>MIT</div>
            <div className="text-xs uppercase tracking-widest font-bold" style={{ color: "#D4CFC8" }}>License</div>
          </div>
          <div className="p-8 rounded-3xl space-y-2" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>DPG</div>
            <div className="text-xs uppercase tracking-widest font-bold" style={{ color: "#D4CFC8" }}>Certified</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Technical Architecture</h2>
            <p style={{ color: "#D4CFC8" }} className="text-lg leading-relaxed">
              Our 7-agent framework, blockchain layer, and API are designed for modularity and scale. We use modern, ethical AI standards to ensure safety and reliability.
            </p>
            <div className="space-y-4">
               {[
                 { title: "7-Agent Framework", icon: Cpu, desc: "Recursive AI coordination engine built with TypeScript." },
                 { title: "Blockchain Layer", icon: Link2, desc: "Polygon/Base smart contracts for immutable case logs." },
                 { title: "Global API", icon: Globe, desc: "REST and WebSocket endpoints for partner integrations." }
               ].map((item) => (
                 <div key={item.title} className="flex gap-4 p-4 rounded-2xl bg-[#1A3A2A]/50 border border-[#2A4A35]">
                    <div className="p-3 rounded-xl bg-[#E8C547]/10 h-fit">
                       <item.icon size={20} className="text-[#E8C547]" />
                    </div>
                    <div>
                       <h4 className="font-bold text-white">{item.title}</h4>
                       <p className="text-sm text-[#D4CFC8]">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>How to Contribute</h2>
            <div className="p-8 rounded-[40px] space-y-6" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
               <div className="space-y-4">
                  <div className="flex items-center gap-3 text-white font-bold">
                    <div className="w-8 h-8 rounded-full bg-[#E8C547] text-black flex items-center justify-center text-xs">1</div>
                    Fork the Repository
                  </div>
                  <div className="flex items-center gap-3 text-white font-bold">
                    <div className="w-8 h-8 rounded-full bg-[#E8C547] text-black flex items-center justify-center text-xs">2</div>
                    Pick an Issue from GitHub
                  </div>
                  <div className="flex items-center gap-3 text-white font-bold">
                    <div className="w-8 h-8 rounded-full bg-[#E8C547] text-black flex items-center justify-center text-xs">3</div>
                    Submit a Pull Request
                  </div>
               </div>
               <div className="h-px bg-[#2A4A35]"></div>
               <div className="space-y-4">
                  <a href="https://github.com/missai" className="flex items-center justify-between p-4 rounded-xl bg-[#0F1A14] border border-[#2A4A35] group">
                     <div className="flex items-center gap-3">
                        <Github size={20} className="text-white" />
                        <span className="text-sm text-[#D4CFC8]">Contribution Guidelines</span>
                     </div>
                     <ExternalLink size={16} className="text-[#2A4A35] group-hover:text-white transition-colors" />
                  </a>
                  <a href="https://discord.gg/missai" className="flex items-center justify-between p-4 rounded-xl bg-[#0F1A14] border border-[#2A4A35] group">
                     <div className="flex items-center gap-3">
                        <MessageCircle size={20} className="text-[#4ECDC4]" />
                        <span className="text-sm text-[#D4CFC8]">Join Developer Discord</span>
                     </div>
                     <ExternalLink size={16} className="text-[#2A4A35] group-hover:text-white transition-colors" />
                  </a>
               </div>
            </div>
          </div>
        </div>

        <div className="p-12 rounded-[40px] flex flex-col md:flex-row gap-12 items-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
           <div className="flex-1 space-y-6">
              <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Deploy Your Instance</h2>
              <p className="text-lg leading-relaxed" style={{ color: "#D4CFC8" }}>
                National agencies and NGOs can fork Missai to deploy their own localized instance. Our platform supports 103 languages and local law enforcement API integrations.
              </p>
              <div className="flex flex-wrap gap-4">
                 <Link to="/resources/docs" className="px-6 py-3 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold transition-all hover:scale-105">
                    Deployment Guide
                 </Link>
                 <a href="https://github.com/missai" className="px-6 py-3 rounded-xl border border-[#2A4A35] text-white font-bold transition-all hover:bg-white/5">
                    View Repo
                 </a>
              </div>
           </div>
           <div className="w-full md:w-80 h-64 rounded-3xl bg-[#0F1A14] border border-[#2A4A35] flex items-center justify-center">
              <GitFork size={64} className="text-[#2A4A35]" />
           </div>
        </div>

        <div className="text-center space-y-8">
           <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Hackathon & Grant History</h3>
              <p style={{ color: "#D4CFC8" }}>Proudly supported by the global developer community.</p>
           </div>
           <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale">
              {["Cloud Run Hackathon", "UNICEF Venture Fund", "Open Source Collective", "Gitcoin Grant"].map((item) => (
                <span key={item} className="text-sm font-bold text-white uppercase tracking-widest">{item}</span>
              ))}
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default OpenSourcePage;
