import React from "react";
import Layout from "../components/Layout";
import AgentStatusIndicator from "../components/AgentStatusIndicator";
import { Eye, Globe, Brain, Network, Shield, Languages, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AGENTS = [
  {
    name: "Tracker",
    icon: MapPin,
    color: "#E8C547",
    href: "/features/tracker",
    description: "Geospatial intelligence engine that cross-references last known locations with transit records, CCTV zones, and border crossing data.",
    capabilities: ["GPS trail analysis", "Transit network mapping", "Border zone alerts", "Geofencing"],
  },
  {
    name: "Vision",
    icon: Eye,
    color: "#4ECDC4",
    href: "/features/vision",
    description: "Computer vision agent running facial feature extraction, age progression modeling, and similarity matching against millions of public images.",
    capabilities: ["Facial recognition", "Age progression", "Image deduplication", "Clothing analysis"],
  },
  {
    name: "Linguist",
    icon: Languages,
    color: "#E8C547",
    href: "/features/linguist",
    description: "Natural language processing across 103 languages, scanning social platforms, news outlets, and community forums for mentions.",
    capabilities: ["103 language support", "Entity extraction", "Sentiment analysis", "Social media scanning"],
  },
  {
    name: "Web Crawler",
    icon: Globe,
    color: "#4ECDC4",
    href: "/features/web-crawler",
    description: "Powered by Firecrawl v2, maps and scrapes thousands of web sources in real-time to find mentions, photos, and location references.",
    capabilities: ["Real-time web mapping", "Content extraction", "Source ranking", "Link analysis"],
  },
  {
    name: "Pattern Recognition",
    icon: Brain,
    color: "#E8C547",
    href: "/features/pattern-recognition",
    description: "Statistical modeling of disappearance patterns, time-series clustering, and behavioral profiling to surface non-obvious connections.",
    capabilities: ["Case clustering", "Temporal analysis", "Behavioral modeling", "Anomaly detection"],
  },
  {
    name: "Intelligence",
    icon: Network,
    color: "#4ECDC4",
    href: "/features/intelligence",
    description: "Cross-case correlation engine that maps known trafficking routes, criminal networks, and law enforcement intelligence data.",
    capabilities: ["Trafficking route mapping", "Network analysis", "Law enforcement links", "Risk scoring"],
  },
  {
    name: "Verification",
    icon: Shield,
    color: "#E8C547",
    href: "/features/verification",
    description: "Multi-source verification agent that cross-checks all intelligence before committing verified findings to the blockchain.",
    capabilities: ["Interpol I-24/7 check", "Data triangulation", "On-chain commitment", "Audit trail"],
  },
];

const FeaturesPage: React.FC = () => (
  <Layout>
    <div className="py-20 px-6" style={{ background: "#0F1A14" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h1
            className="text-5xl font-bold"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            The 7 Agents of Missai
          </h1>
          <p className="text-lg" style={{ color: "#D4CFC8" }}>
            A specialized AI pipeline designed for one mission: finding missing persons.
          </p>
        </div>
        <div className="space-y-6">
          {AGENTS.map((agent, i) => (
            <Link
              key={agent.name}
              to={agent.href}
              className="rounded-xl p-6 flex flex-col md:flex-row gap-6 transition-all hover:scale-[1.01] group"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <div className="flex items-start gap-4 md:w-64 shrink-0">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                  style={{ background: "rgba(78,205,196,0.1)" }}
                >
                  <agent.icon size={24} style={{ color: agent.color }} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-lg" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
                      {agent.name}
                    </span>
                    <AgentStatusIndicator status={i % 3 === 0 ? "finding" : "active"} />
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "#0F1A14", color: "#4ECDC4" }}>
                    Agent #{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                <p className="leading-relaxed" style={{ color: "#D4CFC8" }}>{agent.description}</p>
                <div className="flex flex-wrap gap-2">
                  {agent.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ background: "#0F1A14", color: "#4ECDC4", border: "1px solid #2A4A35" }}
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs font-bold transition-all group-hover:gap-3" style={{ color: "#E8C547" }}>
                  View Agent Details
                  <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  </Layout>
);

export default FeaturesPage;
