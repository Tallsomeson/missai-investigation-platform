import React from "react";
import Layout from "../../components/Layout";
import { Target, Globe, Heart, Shield, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const MissionPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <Link to="/about" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to About Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Our Mission
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Universal access to advanced investigation technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="p-3 rounded-xl bg-[#E8C547]/10 w-fit">
              <Globe size={24} style={{ color: "#E8C547" }} />
            </div>
            <h2 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>Global Search</h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              We believe that no border should stop a search. Our mission is to build a truly global, decentralized investigation network that works for every person, everywhere.
            </p>
          </div>
          <div className="p-8 rounded-3xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="p-3 rounded-xl bg-[#4ECDC4]/10 w-fit">
              <Heart size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <h2 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>Free Forever</h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              Family members should never have to pay to find their loved ones. We are committed to keeping Missai free for all family-led investigations.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <section className="space-y-4">
            <h3 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>Our Core Values</h3>
            <div className="space-y-4">
              {[
                { title: "Transparency", desc: "Every step is verified on-chain to prevent data tampering." },
                { title: "Privacy", desc: "Survivor data is encrypted and protected by strict ethical AI standards." },
                { title: "Community", desc: "Powered by a global network of volunteers and professionals." },
                { title: "Innovation", desc: "Constantly evolving our 7-agent AI pipeline for maximum impact." }
              ].map((v) => (
                <div key={v.title} className="flex gap-4 p-4 rounded-xl bg-[#0F1A14] border border-[#2A4A35]">
                  <Shield size={20} className="text-[#4ECDC4] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">{v.title}</h4>
                    <p className="text-sm text-[#D4CFC8]">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default MissionPage;
