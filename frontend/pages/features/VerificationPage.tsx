import React from "react";
import Layout from "../../components/Layout";

const VerificationPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Verification Agent
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Deepfake detection, sighting authentication, and misinformation filtering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Deepfake Detection</h2>
            <p style={{ color: "#D4CFC8" }}>
              Identifies synthetic images and videos to prevent misinformation from misleading investigation efforts.
            </p>
          </div>
          <div className="p-8 rounded-2xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Sighting Authentication</h2>
            <p style={{ color: "#D4CFC8" }}>
              Our multi-source verification engine cross-checks sightings before they are added to the case timeline and committed on-chain.
            </p>
          </div>
        </div>

        <div className="text-center">
          <button className="px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105" style={{ background: "#E8C547", color: "#0F1A14" }}>
            Learn How We Filter False Leads
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default VerificationPage;
