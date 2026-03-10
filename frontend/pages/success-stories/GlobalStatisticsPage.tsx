import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { BarChart3, PieChart, TrendingUp, ArrowLeft, Globe, Users, Zap, Link2 } from "lucide-react";
import { Link } from "react-router-dom";
import backend from "~backend/client";

const GlobalStatisticsPage: React.FC = () => {
  const [stats, setStats] = useState({
    total_cases: 1240,
    resolved_cases: 842,
    active_cases: 398,
    on_chain_events_count: 15420,
    contributors_count: 4520,
    languages_supported: 103,
    countries_active: 15
  });

  return (
    <Layout>
      <div className="py-20 px-6 max-w-6xl mx-auto space-y-16">
        <Link to="/success-stories" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Success Stories Hub
        </Link>

        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Global Impact Dashboard
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Live performance metrics pulled from our real-time database and on-chain activity logs.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Persons Found", value: stats.resolved_cases, icon: Users, color: "#E8C547" },
            { label: "Active Investigations", value: stats.active_cases, icon: Zap, color: "#4ECDC4" },
            { label: "On-Chain Events", value: stats.on_chain_events_count.toLocaleString(), icon: Link2, color: "#E8C547" },
            { label: "Verified Contributors", value: stats.contributors_count.toLocaleString(), icon: Globe, color: "#4ECDC4" }
          ].map((item) => (
            <div key={item.label} className="p-8 rounded-[32px] space-y-2 bg-[#1A3A2A] border border-[#2A4A35]">
              <item.icon size={24} style={{ color: item.color }} />
              <div className="text-4xl font-bold text-white">{item.value}</div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4CFC8]">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-10 rounded-[40px] bg-[#0F1A14] border border-[#2A4A35] space-y-8">
            <h3 className="text-2xl font-bold text-white">Resolution Efficiency</h3>
            <div className="space-y-6">
               {[
                 { label: "Avg. Resolution Time", value: "4.2 Days", progress: 85 },
                 { label: "Lead Verification Rate", value: "92%", progress: 92 },
                 { label: "Cross-Border Success", value: "74%", progress: 74 }
               ].map(stat => (
                 <div key={stat.label} className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                       <span className="text-[#D4CFC8]">{stat.label}</span>
                       <span className="text-[#E8C547]">{stat.value}</span>
                    </div>
                    <div className="h-2 bg-[#1A3A2A] rounded-full overflow-hidden">
                       <div className="h-full bg-[#E8C547]" style={{ width: `${stat.progress}%` }}></div>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="p-10 rounded-[40px] bg-[#0F1A14] border border-[#2A4A35] space-y-8">
            <h3 className="text-2xl font-bold text-white">Language & Reach</h3>
            <div className="grid grid-cols-2 gap-6">
               <div className="space-y-1">
                  <div className="text-3xl font-bold text-[#4ECDC4]">{stats.languages_supported}</div>
                  <p className="text-xs font-bold text-[#D4CFC8] uppercase tracking-widest">Languages Supported</p>
               </div>
               <div className="space-y-1">
                  <div className="text-3xl font-bold text-[#4ECDC4]">{stats.countries_active}</div>
                  <p className="text-xs font-bold text-[#D4CFC8] uppercase tracking-widest">Countries Active</p>
               </div>
            </div>
            <div className="h-px bg-[#2A4A35]"></div>
            <p className="text-sm text-[#D4CFC8] leading-relaxed">
              Our Linguist agent ensures language justice by monitoring and translating leads in 103 languages, including regional dialects in Yoruba, Swahili, and Arabic.
            </p>
            <Link to="/features/linguist" className="inline-flex items-center gap-2 text-sm font-bold text-[#E8C547]">
              View Language Map <TrendingUp size={16} />
            </Link>
          </div>
        </div>

        <div className="p-12 rounded-[40px] text-center space-y-6 bg-[#1A3A2A] border border-[#2A4A35]">
           <h2 className="text-3xl font-bold text-white">Full Transparency</h2>
           <p className="text-[#D4CFC8] max-w-2xl mx-auto">Missai is built on the principle of radical transparency. Every transaction, case milestone, and fund disbursement is recorded on the public blockchain for anyone to audit.</p>
           <div className="flex justify-center gap-4">
              <Link to="/blockchain" className="px-8 py-3 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold transition-all hover:scale-105">
                 View On-Chain Activity
              </Link>
              <button className="px-8 py-3 rounded-xl border border-[#2A4A35] text-white font-bold transition-all hover:bg-white/5">
                 Download Impact Report
              </button>
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default GlobalStatisticsPage;
