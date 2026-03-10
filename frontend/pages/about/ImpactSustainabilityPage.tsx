import React from "react";
import Layout from "../../components/Layout";
import { Heart, Coins, Shield, ArrowLeft, BarChart3, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const ImpactSustainabilityPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <Link to="/about" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to About Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Impact & Sustainability
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            How we measure success and ensure long-term humanitarian impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl space-y-2 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>124</div>
            <p className="text-xs uppercase tracking-widest font-bold text-[#D4CFC8]">Reunions</p>
          </div>
          <div className="p-8 rounded-3xl space-y-2 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>12k+</div>
            <p className="text-xs uppercase tracking-widest font-bold text-[#D4CFC8]">Verified Sightings</p>
          </div>
          <div className="p-8 rounded-3xl space-y-2 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>15</div>
            <p className="text-xs uppercase tracking-widest font-bold text-[#D4CFC8]">Countries</p>
          </div>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Our Sustainable Model</h2>
            <div className="p-8 rounded-[40px] space-y-6" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-[#4ECDC4]/10 h-fit shrink-0">
                  <Coins size={24} style={{ color: "#4ECDC4" }} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Digital Public Good (DPG)</h4>
                  <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                    By maintaining a certified DPG status, we access sustainable funding from global humanitarian funds and NGOs, ensuring the core platform remains free for families.
                  </p>
                </div>
              </div>
              <div className="h-px bg-[#2A4A35]"></div>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-[#E8C547]/10 h-fit shrink-0">
                  <BarChart3 size={24} style={{ color: "#E8C547" }} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Transparency on the Blockchain</h4>
                  <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                    Every fund received from partners is tracked on-chain. We publish real-time reports on fund disbursement to ensure maximum accountability.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default ImpactSustainabilityPage;
