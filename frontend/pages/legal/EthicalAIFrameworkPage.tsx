import React from "react";
import Layout from "../../components/Layout";
import { Brain, Shield, Eye, CheckCircle, ArrowLeft, Scale, Users } from "lucide-react";
import { Link } from "react-router-dom";

const EthicalAIFrameworkPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/legal" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Legal Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Ethical AI Framework
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Our commitment to fair, transparent, and human-centered artificial intelligence.
          </p>
        </div>

        <div className="p-8 rounded-3xl space-y-6 leading-relaxed" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#E8C547]/10">
              <Scale size={24} style={{ color: "#E8C547" }} />
            </div>
            <h2 className="text-2xl font-bold text-white">AI for Humanity</h2>
          </div>
          <p style={{ color: "#D4CFC8" }}>
            Artificial Intelligence has the power to solve some of the world's most complex problems, but it must be deployed with extreme caution — especially in humanitarian contexts. Missai's ethical framework ensures that our 7-agent pipeline serves people, not just data.
          </p>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Our Core Principles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Bias Mitigation", icon: Users, desc: "We actively audit our Vision and Pattern Recognition agents for racial and geographic bias." },
                { title: "Human-in-the-Loop", icon: CheckCircle, desc: "No critical investigative decision is made by AI alone. Human verification is required." },
                { title: "Transparency", icon: Eye, desc: "Every agent activity is logged and auditable, ensuring full accountability for findings." },
                { title: "Data Minimization", icon: Shield, desc: "We only collect and process the minimum amount of data required to find a missing person." }
              ].map(p => (
                <div key={p.title} className="p-6 rounded-2xl bg-[#0F1A14] border border-[#2A4A35] space-y-3">
                  <p.icon size={20} className="text-[#4ECDC4]" />
                  <h4 className="font-bold text-white">{p.title}</h4>
                  <p className="text-xs text-[#D4CFC8] leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>The 7-Agent Safety Layer</h2>
            <div className="p-8 rounded-[40px] space-y-6 bg-[#1A3A2A]/50 border border-[#2A4A35]">
              <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
                Our recursive agent coordination means that agents act as checks and balances for each other. For example, the <strong>Verification Agent</strong> must cross-reference findings from the <strong>Web Crawler</strong> and <strong>Vision Agent</strong> against known ground-truth data before any lead is escalated.
              </p>
              <div className="flex gap-4">
                <Link to="/features" className="text-sm font-bold text-[#E8C547] flex items-center gap-1">
                  Learn how our agents coordinate <ArrowLeft size={14} className="rotate-180" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default EthicalAIFrameworkPage;
