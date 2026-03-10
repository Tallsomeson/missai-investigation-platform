import React from "react";
import Layout from "../../components/Layout";
import { Github, Code, Cpu, GitFork, ArrowLeft, MessageCircle, ExternalLink, Terminal } from "lucide-react";
import { Link } from "react-router-dom";

const ForDevelopersPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/get-involved" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Get Involved Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold leading-tight" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            For Developers
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Help us build the future of humanitarian technology. Missai is open-source and community-driven.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <a href="https://github.com/missai" target="_blank" rel="noopener noreferrer" className="p-8 rounded-3xl space-y-6 bg-[#1A3A2A] border border-[#2A4A35] transition-all hover:border-[#E8C547] group">
            <div className="flex items-center justify-between">
              <Github size={32} className="text-white" />
              <ExternalLink size={18} className="text-[#2A4A35] group-hover:text-white transition-colors" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">GitHub Repository</h3>
              <p className="text-sm text-[#D4CFC8]">Explore the core 7-agent framework, blockchain contracts, and frontend codebase.</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold text-[#E8C547] uppercase tracking-widest">
              <span>1.2k Stars</span>
              <span>150+ Contributors</span>
            </div>
          </a>

          <a href="https://discord.gg/missai" target="_blank" rel="noopener noreferrer" className="p-8 rounded-3xl space-y-6 bg-[#1A3A2A] border border-[#2A4A35] transition-all hover:border-[#4ECDC4] group">
            <div className="flex items-center justify-between">
              <MessageCircle size={32} className="text-[#4ECDC4]" />
              <ExternalLink size={18} className="text-[#2A4A35] group-hover:text-white transition-colors" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Developer Discord</h3>
              <h3 className="text-2xl font-bold text-white">Technical Community</h3>
              <p className="text-sm text-[#D4CFC8]">Join our Discord to discuss agent logic, data ethics, and blockchain architecture.</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold text-[#4ECDC4] uppercase tracking-widest">
              <span>Active Research</span>
              <span>24/7 Collaboration</span>
            </div>
          </a>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Agent Development Framework</h2>
            <div className="p-8 rounded-[40px] space-y-6 bg-[#0F1A14] border border-[#2A4A35]">
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-[#E8C547]/10 h-fit shrink-0">
                  <Cpu size={24} style={{ color: "#E8C547" }} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Modular Agent Logic</h4>
                  <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                    Our agents are built using a modular TypeScript framework. You can contribute by improving existing agent capabilities or proposing new specialized agents for the pipeline.
                  </p>
                </div>
              </div>
              <div className="h-px bg-[#2A4A35]"></div>
              <div className="space-y-4">
                <h5 className="text-xs font-bold uppercase tracking-widest text-[#4ECDC4]">Quick Start</h5>
                <div className="bg-black rounded-xl p-4 font-mono text-sm text-[#D4CFC8] overflow-x-auto">
                  <code>git clone https://github.com/missai/core.git<br/>cd core && npm install<br/>npm run dev:agents</code>
                </div>
              </div>
            </div>
          </section>

          <section className="grid md:grid-cols-3 gap-6">
            {[
              { title: "API Reference", icon: Terminal, desc: "Complete documentation for our REST and GraphQL endpoints." },
              { title: "Smart Contracts", icon: Code, desc: "Audited Solidity contracts for Polygon and Base networks." },
              { title: "DPG Guidelines", icon: GitFork, desc: "How to contribute in compliance with Digital Public Good standards." }
            ].map(item => (
              <div key={item.title} className="p-6 rounded-2xl bg-[#1A3A2A]/50 border border-[#2A4A35] space-y-3 transition-all hover:scale-[1.02]">
                <item.icon size={20} className="text-[#E8C547]" />
                <h4 className="font-bold text-white">{item.title}</h4>
                <p className="text-xs text-[#D4CFC8]">{item.desc}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default ForDevelopersPage;
