import React from "react";
import Layout from "../../components/Layout";
import { Search, FileText, Download, ArrowLeft, BarChart3, Globe, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const REPORTS = [
  {
    title: "2025 Annual Impact Report",
    date: "Jan 2026",
    type: "Impact",
    desc: "A comprehensive look at reunions, community growth, and platform performance over the last year."
  },
  {
    title: "AI Ethics in Missing Person Investigations",
    date: "Dec 2025",
    type: "Research",
    desc: "A peer-reviewed study on the deployment of multi-agent AI systems in high-stakes humanitarian contexts."
  },
  {
    title: "Regional Analysis: Sub-Saharan Africa",
    date: "Nov 2025",
    type: "Regional",
    desc: "Mapping disappearance patterns and recovery rates across 12 African nations using Missai data."
  }
];

const ResearchReportsPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Resources Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Research & Reports
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Data-driven insights into global missing person patterns and the effectiveness of AI investigations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#E8C547]/10 flex items-center justify-center mx-auto">
              <BarChart3 size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="font-bold text-white">Impact Data</h3>
            <p className="text-xs text-[#D4CFC8]">Real-time performance metrics from our global investigation network.</p>
          </div>
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#4ECDC4]/10 flex items-center justify-center mx-auto">
              <Globe size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <h3 className="font-bold text-white">Regional Analysis</h3>
            <p className="text-xs text-[#D4CFC8]">In-depth reports on disappearance trends by geographic hotspot.</p>
          </div>
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#E8C547]/10 flex items-center justify-center mx-auto">
              <Shield size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="font-bold text-white">AI Ethics</h3>
            <p className="text-xs text-[#D4CFC8]">Publications on bias mitigation and survivor-centered AI design.</p>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Latest Publications</h2>
          <div className="grid gap-6">
            {REPORTS.map((report) => (
              <div key={report.title} className="p-8 rounded-3xl bg-[#0F1A14] border border-[#2A4A35] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group transition-all hover:border-[#E8C547]">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#4ECDC4] bg-[#4ECDC4]/10 px-2 py-1 rounded-full">{report.type}</span>
                    <span className="text-[10px] font-bold text-[#D4CFC8]">{report.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "DM Serif Display, serif" }}>{report.title}</h3>
                  <p className="text-sm text-[#D4CFC8] leading-relaxed max-w-2xl">{report.desc}</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1A3A2A] text-white font-bold text-sm transition-all hover:bg-[#E8C547] hover:text-[#0F1A14]">
                  <Download size={16} />
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 rounded-[40px] bg-[#1A3A2A] border border-[#2A4A35] flex flex-col md:flex-row gap-12 items-center">
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-white">Academic Data Access</h2>
              <p className="text-[#D4CFC8] leading-relaxed">
                We provide anonymized datasets for university researchers and policy makers. If you are conducting research on human rights, AI ethics, or migration patterns, you can apply for research-tier API access.
              </p>
              <Link to="/partners/academic" className="inline-flex items-center gap-2 text-sm font-bold text-[#E8C547]">
                Learn about Research Access <ArrowLeft size={14} className="rotate-180" />
              </Link>
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default ResearchReportsPage;
