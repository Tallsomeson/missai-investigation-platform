import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import BlockchainTimeline from "../components/BlockchainTimeline";
import backend from "~backend/client";
import { Link2, Shield, Globe, Lock } from "lucide-react";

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
      <div className="py-16 px-6" style={{ background: "#0F1A14", minHeight: "100vh" }}>
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1
              className="text-5xl font-bold"
              style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
            >
              Blockchain Transparency
            </h1>
            <p className="text-lg" style={{ color: "#D4CFC8" }}>
              Every verified event is permanently recorded on-chain — immutable, auditable, and
              accessible to everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: Shield, title: "Immutable Records", desc: "Cannot be altered or deleted once committed." },
              { icon: Globe, title: "Publicly Verifiable", desc: "Any block explorer can verify the data." },
              { icon: Lock, title: "Privacy-Preserving", desc: "Personal details hashed; only metadata on-chain." },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-5 text-center space-y-3"
                style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
              >
                <item.icon size={28} style={{ color: "#4ECDC4", margin: "0 auto" }} />
                <h3 className="font-semibold" style={{ color: "#F5F0E8" }}>{item.title}</h3>
                <p className="text-sm" style={{ color: "#D4CFC8" }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div>
            <h2
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
            >
              Live On-Chain Events
            </h2>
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
