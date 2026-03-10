import React from "react";
import Layout from "../components/Layout";
import { FileText, Zap, Globe, Brain, Users, CheckCircle } from "lucide-react";

const STEPS = [
  {
    icon: FileText,
    title: "Report",
    subtitle: "Submit a case for free",
    desc: "Family members or organizations submit a missing person report with photos, description, and last known location. No fees, no barriers — designed for everyone.",
  },
  {
    icon: Zap,
    title: "Agents Activate",
    subtitle: "7 AI agents deploy instantly",
    desc: "All 7 specialized agents begin working in parallel within seconds. Tracker, Vision, Linguist, Web Crawler, Pattern Recognition, Intelligence, and Verification agents initialize.",
  },
  {
    icon: Globe,
    title: "Global Network",
    subtitle: "Real-time web intelligence",
    desc: "The Web Crawler agent uses Firecrawl v2 to scan thousands of sources. The Linguist scans social media in 12 languages. Intelligence correlates with known networks.",
  },
  {
    icon: Brain,
    title: "Intelligence Surfaces",
    subtitle: "Leads ranked by confidence",
    desc: "Pattern Recognition clusters related cases. All findings are scored by confidence (0–100%) and prioritized for investigators and families to review.",
  },
  {
    icon: Users,
    title: "Community Verifies",
    subtitle: "Earn MISS tokens for tips",
    desc: "Community contributors submit sightings from anywhere in the world. Verified sightings earn 50 MISS tokens, redeemable for airtime, data, or charitable donation.",
  },
  {
    icon: CheckCircle,
    title: "Resolution",
    subtitle: "Immutable record on-chain",
    desc: "Every verified lead and sighting is committed to the blockchain. When a case is resolved, the complete audit trail is permanently preserved as an on-chain memorial.",
  },
];

const HowItWorksPage: React.FC = () => (
  <Layout>
    <div className="py-20 px-6" style={{ background: "#0F1A14" }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h1
            className="text-5xl font-bold"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            How It Works
          </h1>
          <p className="text-lg" style={{ color: "#D4CFC8" }}>
            From report to resolution in six steps.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 top-6 bottom-6 w-0.5 hidden md:block"
            style={{ background: "linear-gradient(180deg, #E8C547, #4ECDC4)" }}
          />

          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <div key={step.title} className="flex gap-6">
                <div
                  className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "#1A3A2A", border: "2px solid #E8C547" }}
                >
                  <step.icon size={20} style={{ color: "#E8C547" }} />
                </div>
                <div
                  className="flex-1 rounded-xl p-6"
                  style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="text-sm font-bold"
                      style={{ color: "#E8C547" }}
                    >
                      Step {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs" style={{ color: "#4ECDC4" }}>
                      {step.subtitle}
                    </span>
                  </div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
                  >
                    {step.title}
                  </h3>
                  <p className="leading-relaxed" style={{ color: "#D4CFC8" }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </Layout>
);

export default HowItWorksPage;
