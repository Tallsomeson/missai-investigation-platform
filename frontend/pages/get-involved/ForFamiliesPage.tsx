import React from "react";
import Layout from "../../components/Layout";
import { Heart, Shield, Globe, Zap, ArrowLeft, MessageCircle, Link2 } from "lucide-react";
import { Link } from "react-router-dom";

const ForFamiliesPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/get-involved" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Get Involved Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold leading-tight" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            For Families: Free, Forever.
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            We provide families with the world's most advanced investigation tools at no cost.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Free Reporting", icon: Heart, desc: "Submit a case in 60 seconds with no fees." },
            { title: "24/7 Support", icon: MessageCircle, desc: "Multilingual assistance in 103 languages." },
            { title: "Blockchain Record", icon: Link2, desc: "An immutable, permanent audit trail." }
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl space-y-3" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
              <item.icon size={24} style={{ color: "#E8C547" }} />
              <h3 className="font-bold text-white">{item.title}</h3>
              <p className="text-sm text-[#D4CFC8]">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>The Family Experience</h2>
            <div className="space-y-4">
              {[
                { step: "1", title: "Report a Case", desc: "Use our trauma-informed reporting tool to provide details and photos." },
                { step: "2", title: "Agent Activation", desc: "7 specialized AI agents begin scanning global data sources immediately." },
                { step: "3", title: "Real-time Dashboard", desc: "Track every lead, sighting, and agent activity from your private portal." },
                { step: "4", title: "Community Network", desc: "Our global network of verified contributors helps search on the ground." }
              ].map((s) => (
                <div key={s.step} className="flex gap-6 p-6 rounded-2xl bg-[#0F1A14] border border-[#2A4A35]">
                  <div className="w-10 h-10 rounded-full bg-[#E8C547] text-black flex items-center justify-center font-bold shrink-0">{s.step}</div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{s.title}</h4>
                    <p className="text-sm text-[#D4CFC8]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-8 rounded-[32px] space-y-6" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="flex items-center gap-3">
              <Shield size={24} className="text-[#4ECDC4]" />
              <h3 className="text-2xl font-bold text-white">Privacy & Safety First</h3>
            </div>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              We understand the sensitivity of missing person cases. Your data is encrypted, and public sharing only happens with your explicit consent. We follow strict international child protection protocols.
            </p>
            <Link to="/legal/privacy" className="text-sm font-bold text-[#E8C547] flex items-center gap-1">
              Read our Privacy Commitment <Zap size={14} />
            </Link>
          </section>
        </div>

        <div className="text-center space-y-8">
          <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Ready to Start a Search?</h2>
          <Link
            to="/auth/signup"
            className="inline-block px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            Report a Missing Person Now
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default ForFamiliesPage;
