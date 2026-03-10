import React from "react";
import Layout from "../../components/Layout";

const TrackerPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Tracker Agent
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            The orchestration engine that coordinates all agents and manages the investigation timeline.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Agent Role</h2>
            <p style={{ color: "#D4CFC8" }}>
              The Tracker agent serves as the central brain of every investigation. It assigns tasks to specialized agents, monitors their progress, and synthesizes findings into a cohesive timeline.
            </p>
          </div>
          <div className="p-8 rounded-2xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Coordination Capabilities</h2>
            <ul className="list-disc list-inside space-y-2" style={{ color: "#D4CFC8" }}>
              <li>Dynamic agent task assignment</li>
              <li>Real-time progress tracking</li>
              <li>Cross-agent data synthesis</li>
              <li>Escalation logic management</li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <button className="px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105" style={{ background: "#E8C547", color: "#0F1A14" }}>
            Start a Free Investigation
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default TrackerPage;
