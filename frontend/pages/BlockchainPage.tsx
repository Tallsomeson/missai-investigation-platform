import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import BlockchainTimeline from "../components/BlockchainTimeline";
import backend from "~backend/client";
import { Link2, Shield, Globe, Lock, Coins, Search, ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const BlockchainPage: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    backend.blockchain.events({} as any)
      .then((res) => setEvents(res.events))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="py-20 px-6" style={{ background: "#0F1A14", minHeight: "100vh" }}>
        <div className="max-w-5xl mx-auto space-y-20">
          <div className="text-center space-y-4">
            <h1
              className="text-5xl md:text-6xl font-bold"
              style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
            >
              Blockchain Transparency Layer
            </h1>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
              How Missai uses decentralized technology to ensure case record immutability, fund transparency, and contributor incentives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "What gets recorded?", desc: "Case creation hashes, milestone events, and verified sightings." },
              { icon: Globe, title: "Which chain?", desc: "Polygon/Base for low gas, USDC compatibility, and UNICEF alignment." },
              { icon: Coins, title: "Donor Transparency", desc: "Real-time on-chain tracking of every fund disbursement." },
              { icon: Search, title: "Public Audit", desc: "Every investigation step is permanently verifiable by anyone." },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl p-6 space-y-4"
                style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
              >
                <div className="p-3 rounded-xl w-fit" style={{ background: "rgba(78,205,196,0.1)" }}>
                  <item.icon size={24} style={{ color: "#4ECDC4" }} />
                </div>
                <h3 className="text-lg font-bold" style={{ color: "#F5F0E8" }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="space-y-6">
                <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>MISS Token Utility</h2>
                <p className="text-lg leading-relaxed" style={{ color: "#D4CFC8" }}>
                  The MISS token is the heartbeat of our community search network. It incentivizes verified contributions while maintaining the platform's free-forever model for families.
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-[#D4CFC8]">
                    <div className="w-6 h-6 rounded-full bg-[#E8C547]/10 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#E8C547]"></div>
                    </div>
                    Earn tokens for every verified sighting report.
                  </li>
                  <li className="flex gap-3 text-[#D4CFC8]">
                    <div className="w-6 h-6 rounded-full bg-[#E8C547]/10 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#E8C547]"></div>
                    </div>
                    Redeem tokens for search resources or donate to cases.
                  </li>
                  <li className="flex gap-3 text-[#D4CFC8]">
                    <div className="w-6 h-6 rounded-full bg-[#E8C547]/10 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#E8C547]"></div>
                    </div>
                    Governance participation for verified contributors.
                  </li>
                </ul>
                <Link to="/get-involved/volunteers" className="inline-flex items-center gap-2 font-bold" style={{ color: "#E8C547" }}>
                  Learn How to Earn MISS Tokens
                  <ArrowRight size={18} />
                </Link>
             </div>
             <div className="p-10 rounded-3xl space-y-8" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#4ECDC4]">Contract Status</h4>
                  <div className="flex items-center gap-2 text-2xl font-bold text-white">
                    <Shield size={24} className="text-[#4ECDC4]" />
                    Audited & Verified
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-[#2A4A35]">
                    <span className="text-sm text-[#D4CFC8]">Audit Firm</span>
                    <span className="text-sm font-bold text-white">CertiK / OpenZeppelin</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-[#2A4A35]">
                    <span className="text-sm text-[#D4CFC8]">Last Audit</span>
                    <span className="text-sm font-bold text-white">Feb 2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#D4CFC8]">DPG Status</span>
                    <span className="text-sm font-bold text-[#E8C547]">Certified Good</span>
                  </div>
                </div>
                <a 
                  href="https://polygonscan.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:bg-white/5" 
                  style={{ border: "1px solid #2A4A35", color: "#F5F0E8" }}
                >
                  View on Explorer
                  <ExternalLink size={16} />
                </a>
             </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-8">
              <h2
                className="text-3xl font-bold"
                style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
              >
                Live On-Chain Activity
              </h2>
              <div className="text-xs font-mono text-[#4ECDC4]">CONNECTED TO POLYGON MAINNET</div>
            </div>
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 rounded-xl animate-pulse" style={{ background: "#1A3A2A" }} />
                ))}
              </div>
            ) : (
              <BlockchainTimeline events={events} />
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BlockchainPage;
