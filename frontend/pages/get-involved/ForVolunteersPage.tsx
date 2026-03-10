import React from "react";
import Layout from "../../components/Layout";
import { Users, Coins, MapPin, CheckCircle, ArrowLeft, Trophy, Zap, Bell } from "lucide-react";
import { Link } from "react-router-dom";

const ForVolunteersPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/get-involved" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Get Involved Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold leading-tight" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            For Community Contributors
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Become a verified searcher and earn MISS tokens for helping bring people home.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#E8C547]/10 flex items-center justify-center mx-auto">
              <Coins size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="font-bold text-white">Earn MISS</h3>
            <p className="text-sm text-[#D4CFC8]">Get rewarded for every verified sighting report.</p>
          </div>
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#4ECDC4]/10 flex items-center justify-center mx-auto">
              <Bell size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <h3 className="font-bold text-white">Geo-Alerts</h3>
            <p className="text-sm text-[#D4CFC8]">Receive alerts when someone goes missing near you.</p>
          </div>
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#E8C547]/10 flex items-center justify-center mx-auto">
              <Trophy size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="font-bold text-white">Leaderboard</h3>
            <p className="text-sm text-[#D4CFC8]">Gain recognition for your impact in the community.</p>
          </div>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>How It Works</h2>
            <div className="space-y-4">
              {[
                { title: "Subscribe to Alerts", icon: MapPin, desc: "Set your search radius and receive notifications for active cases in your area." },
                { title: "Report a Sighting", icon: Zap, desc: "If you see a missing person, submit a report with photos and GPS coordinates through the app." },
                { title: "Verification Process", icon: CheckCircle, desc: "Our Verification Agent and local partners cross-check your report using multi-source data." },
                { title: "Earn Rewards", icon: Coins, desc: "Once verified, 50 MISS tokens are instantly deposited into your blockchain wallet." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 rounded-2xl bg-[#0F1A14] border border-[#2A4A35] transition-all hover:border-[#4ECDC4]">
                  <div className="p-3 rounded-xl bg-[#4ECDC4]/10 h-fit">
                    <item.icon size={24} style={{ color: "#4ECDC4" }} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-[#D4CFC8]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-8 rounded-[32px] space-y-6" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
            <h3 className="text-2xl font-bold text-white">MISS Token Utility</h3>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              The MISS token is more than just a reward. It's a tool for humanitarian action. You can redeem tokens for airtime, data, or search resources, or donate them to support specific cases and family-led search efforts.
            </p>
            <div className="flex gap-4">
              <Link to="/blockchain" className="text-sm font-bold text-[#E8C547] flex items-center gap-1">
                Learn about MISS Token <ArrowLeft size={14} className="rotate-180" />
              </Link>
            </div>
          </section>
        </div>

        <div className="text-center space-y-8">
          <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Join the Global Network</h2>
          <Link
            to="/auth/signup"
            className="inline-block px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            Become a Verified Contributor
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default ForVolunteersPage;
