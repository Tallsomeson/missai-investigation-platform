import React from "react";
import Layout from "../../components/Layout";
import { Building2, Shield, Network, FileText, ArrowLeft, Zap, Globe, Lock } from "lucide-react";
import { Link } from "react-router-dom";

const ForOrganizationsPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/get-involved" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Get Involved Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold leading-tight" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            For Organizations
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Partner with Missai to scale your investigation capacity and access global intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl space-y-6" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="flex items-center gap-3">
              <Globe size={24} className="text-[#E8C547]" />
              <h2 className="text-2xl font-bold text-white">NGOs & Charities</h2>
            </div>
            <p className="text-sm text-[#D4CFC8] leading-relaxed">
              We offer subsidized access for humanitarian organizations. Manage multiple cases, coordinate local volunteer networks, and access our multi-agent AI pipeline.
            </p>
            <ul className="space-y-3">
              {["Multi-case Dashboard", "Volunteer Management", "Custom Agent Tuning", "Regional Data Sovereignty"].map(f => (
                <li key={f} className="flex items-center gap-2 text-xs font-bold text-[#4ECDC4]">
                  <Zap size={12} /> {f}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold text-sm">Apply for NGO Partnership</button>
          </div>

          <div className="p-8 rounded-3xl space-y-6" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="flex items-center gap-3">
              <Shield size={24} className="text-[#4ECDC4]" />
              <h2 className="text-2xl font-bold text-white">Law Enforcement</h2>
            </div>
            <p className="text-sm text-[#D4CFC8] leading-relaxed">
              Secure, high-priority access for national police and global agencies like Interpol. Integrated with I-24/7 protocols and classified data handling.
            </p>
            <ul className="space-y-3">
              {["Interpol Integration", "Classified Leads Queue", "API Access", "Forensic Data Analysis"].map(f => (
                <li key={f} className="flex items-center gap-2 text-xs font-bold text-[#4ECDC4]">
                  <Zap size={12} /> {f}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-xl border border-[#E8C547] text-[#E8C547] font-bold text-sm">Contact Law Enforcement Team</button>
          </div>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>API & Integration</h2>
            <div className="p-8 rounded-[40px] flex flex-col md:flex-row gap-10 items-center" style={{ background: "#0F1A14", border: "1px solid #2A4A35" }}>
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2 text-[#4ECDC4] font-mono text-xs">
                  <Network size={14} /> SYSTEM STATUS: OPERATIONAL
                </div>
                <h3 className="text-2xl font-bold text-white">Scale with Our Global API</h3>
                <p className="text-sm text-[#D4CFC8] leading-relaxed">
                  Integrate Missai intelligence directly into your existing case management systems. Our REST and WebSocket APIs provide real-time updates from all 7 agents.
                </p>
                <Link to="/resources/docs" className="inline-flex items-center gap-2 text-sm font-bold text-[#E8C547]">
                  View API Documentation <ArrowLeft size={14} className="rotate-180" />
                </Link>
              </div>
              <div className="w-full md:w-64 aspect-square rounded-2xl bg-[#1A3A2A] border border-[#2A4A35] p-6 font-mono text-[10px] text-[#4ECDC4] overflow-hidden">
                <pre>{`GET /v1/cases/active
{
  "status": "success",
  "agents_active": 7,
  "live_leads": 124,
  "on_chain": true
}`}</pre>
              </div>
            </div>
          </section>

          <section className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Secure Access", icon: Lock, desc: "End-to-end encryption for all organizational communications." },
              { title: "Audit Trail", icon: FileText, desc: "Complete, immutable log of all investigative steps." },
              { title: "Team Roles", icon: Building2, desc: "Granular permission sets for investigators and admins." }
            ].map(item => (
              <div key={item.title} className="p-6 rounded-2xl bg-[#1A3A2A]/50 border border-[#2A4A35] space-y-3">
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

export default ForOrganizationsPage;
