import React from "react";
import Layout from "../../components/Layout";
import { ArrowLeft, History, Globe, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";

const StoryPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/about" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to About Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold leading-tight" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Our Story: From Heritage to Innovation
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Bridging ancestral tracking wisdom with modern AI to solve a global crisis.
          </p>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>The Origin of the Name</h2>
            <div className="p-8 rounded-3xl space-y-4 leading-relaxed" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
              <p style={{ color: "#D4CFC8" }}>
                The name <strong>Missai</strong> is a tribute to the tracking heritage of the <strong>Maasai</strong>, <strong>San</strong>, and <strong>Khoi</strong> peoples. For millennia, these cultures have perfected the art of tracking across vast, unforgiving landscapes — reading signs that others might miss and understanding the subtle connections between environment and movement.
              </p>
              <p style={{ color: "#D4CFC8" }}>
                We believe that modern technology can learn from this ancient philosophy. In a world where data is the new landscape, our AI agents are designed to be "digital trackers" — identifying patterns and finding the missing where traditional systems fail.
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>The Problem: Global Inequality</h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              Every year, millions of people go missing. However, the technology used to find them is highly unequal. High-income regions have access to advanced surveillance and digital forensics, while families in many other parts of the world are left with limited resources and slow manual processes.
            </p>
            <div className="grid md:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4 p-4 rounded-xl bg-[#0F1A14] border border-[#2A4A35]">
                <Globe size={24} className="text-[#E8C547] shrink-0" />
                <div>
                  <h4 className="font-bold text-white">Universal Access</h4>
                  <p className="text-sm text-[#D4CFC8]">Every family deserves the best technology available, regardless of location or income.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-xl bg-[#0F1A14] border border-[#2A4A35]">
                <Shield size={24} className="text-[#4ECDC4] shrink-0" />
                <div>
                  <h4 className="font-bold text-white">Ethical Guardrails</h4>
                  <p className="text-sm text-[#D4CFC8]">Powerful search tools must be balanced with strict privacy and child protection standards.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Why Open Source Matters</h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              We built Missai as an open-source platform because global problems require global collaboration. By making our code public, we ensure:
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-[#D4CFC8]">
                <Users size={18} className="text-[#E8C547] mt-1 shrink-0" />
                <span><strong>Community Audit:</strong> Transparency in how our AI agents process and verify data.</span>
              </li>
              <li className="flex gap-3 text-[#D4CFC8]">
                <History size={18} className="text-[#E8C547] mt-1 shrink-0" />
                <span><strong>Longevity:</strong> The platform belongs to the community, not a single entity.</span>
              </li>
              <li className="flex gap-3 text-[#D4CFC8]">
                <Globe size={18} className="text-[#E8C547] mt-1 shrink-0" />
                <span><strong>Localization:</strong> National agencies can fork and deploy their own regional instances.</span>
              </li>
            </ul>
          </section>
        </div>

        <div className="p-10 rounded-[40px] text-center space-y-6" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
          <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Join Our Journey</h2>
          <p style={{ color: "#D4CFC8" }} className="max-w-2xl mx-auto">
            Missai is more than just code — it's a movement to ensure no one is ever truly lost.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/open-source" className="px-8 py-3 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold transition-all hover:scale-105">
              Explore Our Code
            </Link>
            <Link to="/get-involved" className="px-8 py-3 rounded-xl border border-[#2A4A35] text-white font-bold transition-all hover:bg-white/5">
              Get Involved
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StoryPage;
