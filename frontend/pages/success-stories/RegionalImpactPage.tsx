import React from "react";
import Layout from "../../components/Layout";
import { Globe, ArrowLeft, Map, ArrowRight, Zap, Users } from "lucide-react";
import { Link } from "react-router-dom";

const REGIONS = [
  {
    name: "Africa",
    cases: 450,
    reunions: 312,
    desc: "Focusing on rapid response in high-density urban areas like Lagos and Nairobi, and cross-border tracking in the Sahel.",
    featured: "The 24-Hour Reunion: Lagos"
  },
  {
    name: "Asia-Pacific",
    cases: 380,
    reunions: 245,
    desc: "Monitoring migration routes and providing language support for over 40 regional dialects across Southeast Asia.",
    featured: "Cross-Border Recovery: Bangkok"
  },
  {
    name: "Latin America",
    cases: 210,
    reunions: 156,
    desc: "Collaborating with local NGOs to identify missing persons along transit corridors and in remote communities.",
    featured: "Community-Led Search: Bogota"
  },
  {
    name: "Europe",
    cases: 120,
    reunions: 98,
    desc: "Integrating with national police APIs to provide real-time lead verification across the Schengen area.",
    featured: "Safe Recovery: Berlin"
  }
];

const RegionalImpactPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-6xl mx-auto space-y-16">
        <Link to="/success-stories" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Success Stories Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Regional Impact
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Local relevance, global reach. Explore our success stories by region.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {REGIONS.map((region) => (
            <div key={region.name} className="p-8 rounded-[32px] bg-[#1A3A2A] border border-[#2A4A35] space-y-6 group transition-all hover:border-[#E8C547]">
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-[#E8C547]/10">
                  <Globe size={24} style={{ color: "#E8C547" }} />
                </div>
                <div className="text-right">
                   <div className="text-2xl font-bold text-white">{region.reunions}</div>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-[#4ECDC4]">Verified Reunions</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-white" style={{ fontFamily: "DM Serif Display, serif" }}>{region.name}</h3>
                <p className="text-sm text-[#D4CFC8] leading-relaxed">{region.desc}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0F1A14] border border-[#2A4A35]">
                 <p className="text-[10px] font-bold uppercase tracking-widest text-[#E8C547] mb-1">Featured Case</p>
                 <p className="text-sm text-white font-bold">{region.featured}</p>
              </div>

              <button className="flex items-center gap-2 text-xs font-bold text-white group-hover:gap-3 transition-all">
                Explore {region.name} Stories <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className="p-12 rounded-[40px] flex flex-col md:flex-row gap-12 items-center bg-[#0F1A14] border border-[#2A4A35]">
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-white">Global Search Network</h2>
              <p className="text-[#D4CFC8] leading-relaxed">
                Missai's impact is powered by a global network of over 4,500 verified community contributors and 15 national agency partners. No matter where someone goes missing, our network is ready to respond.
              </p>
              <div className="flex gap-6">
                 <div className="flex items-center gap-2">
                    <Zap size={18} className="text-[#E8C547]" />
                    <span className="text-xs font-bold text-white uppercase tracking-widest">Active 24/7</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Users size={18} className="text-[#4ECDC4]" />
                    <span className="text-xs font-bold text-white uppercase tracking-widest">Global Reach</span>
                 </div>
              </div>
           </div>
           <div className="w-full md:w-64 h-64 rounded-3xl bg-[#1A3A2A] border border-[#2A4A35] flex items-center justify-center">
              <Map size={64} className="text-[#2A4A35]" />
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default RegionalImpactPage;
