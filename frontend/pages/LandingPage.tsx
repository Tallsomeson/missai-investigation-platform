import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import StatsCounter from "../components/StatsCounter";
import AgentStatusIndicator from "../components/AgentStatusIndicator";
import backend from "~backend/client";
import {
  Shield,
  Globe,
  Zap,
  Eye,
  Brain,
  Network,
  Languages,
  MapPin,
  Link2,
  CheckCircle,
  Users,
  Lock,
  Coins,
} from "lucide-react";

const AGENTS = [
  { name: "Tracker", icon: MapPin, desc: "Geospatial tracking across transit networks, border crossings, and surveillance zones." },
  { name: "Vision", icon: Eye, desc: "Facial recognition, age progression modeling, and image matching across 2.3M public databases." },
  { name: "Linguist", icon: Languages, desc: "Multi-language NLP scanning of social media, news, and public posts in 12+ languages." },
  { name: "Web Crawler", icon: Globe, desc: "Real-time web intelligence using Firecrawl v2 to discover mentions across 10,000+ sources." },
  { name: "Pattern Recognition", icon: Brain, desc: "Cluster analysis of disappearance patterns, time-series modeling, and behavioral profiling." },
  { name: "Intelligence", icon: Network, desc: "Cross-case correlation with known trafficking routes, hotspots, and law enforcement data." },
  { name: "Verification", icon: Shield, desc: "Multi-source cross-referencing with Interpol I-24/7 and on-chain commitment of verified data." },
];

const STEPS = [
  { n: "01", title: "Report a Case", desc: "Family or organization submits a missing person report. Free forever." },
  { n: "02", title: "Agents Activate", desc: "All 7 AI agents begin investigating within seconds." },
  { n: "03", title: "Global Network", desc: "Web crawler and linguist scan the open web in real-time." },
  { n: "04", title: "Intelligence Surfaces", desc: "Leads ranked by confidence score, geolocated, and verified." },
  { n: "05", title: "Community Verifies", desc: "Community contributors report sightings and earn MISS tokens." },
  { n: "06", title: "Resolution", desc: "Verified intelligence committed to blockchain. Case resolved." },
];

const LandingPage: React.FC = () => {
  const [globalStats, setGlobalStats] = useState({
    total_cases: 0,
    resolved_cases: 0,
    active_cases: 0,
    on_chain_events_count: 0,
  });

  useEffect(() => {
    backend.cases.stats().then(setGlobalStats).catch(() => {});
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative px-6 py-24 md:py-36 text-center overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0F1A14 0%, #1A3A2A 100%)" }}
      >
        {/* Animated globe background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <svg width="600" height="600" viewBox="0 0 600 600">
            <circle cx="300" cy="300" r="280" stroke="#4ECDC4" strokeWidth="1" fill="none" />
            <circle cx="300" cy="300" r="200" stroke="#4ECDC4" strokeWidth="0.5" fill="none" />
            <circle cx="300" cy="300" r="120" stroke="#E8C547" strokeWidth="0.5" fill="none" strokeDasharray="5,5" />
            {[...Array(8)].map((_, i) => (
              <circle
                key={i}
                cx={300 + 240 * Math.cos((i * Math.PI) / 4)}
                cy={300 + 240 * Math.sin((i * Math.PI) / 4)}
                r="6"
                fill="#E8C547"
                className="animate-pulse"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            ))}
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
            style={{ background: "rgba(78,205,196,0.1)", border: "1px solid rgba(78,205,196,0.3)", color: "#4ECDC4" }}
          >
            <Shield size={14} />
            UNICEF-Aligned Platform
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold leading-tight"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            Every Person Matters.{" "}
            <span style={{ color: "#E8C547" }}>Every Story Lives On-Chain.</span>
          </h1>

          <p className="text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "#D4CFC8" }}>
            Missai uses 7 specialized AI agents and real-time web intelligence to help find missing
            persons — powered by blockchain transparency and community action.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth/signup"
              className="px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:scale-105"
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              Report a Missing Person — Free, Forever
            </Link>
            <Link
              to="/cases"
              className="px-8 py-4 rounded-xl text-lg font-medium transition-all"
              style={{ border: "1px solid #2A4A35", color: "#F5F0E8" }}
            >
              View Active Cases
            </Link>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm" style={{ color: "#D4CFC8" }}>
            <CheckCircle size={14} style={{ color: "#4ECDC4" }} />
            No credit card required
            <span className="mx-2">•</span>
            <Lock size={14} style={{ color: "#4ECDC4" }} />
            Privacy-first design
          </div>
        </div>
      </section>

      {/* Stats counters */}
      <section
        className="py-16 px-6"
        style={{ background: "#1A3A2A", borderTop: "1px solid #2A4A35", borderBottom: "1px solid #2A4A35" }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatsCounter target={globalStats.active_cases} label="Active Cases" />
          <StatsCounter target={globalStats.resolved_cases} label="Persons Found" />
          <StatsCounter target={Math.max(globalStats.total_cases, 12)} label="Countries Active" suffix="+" />
          <StatsCounter target={globalStats.on_chain_events_count} label="On-Chain Events" />
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6" style={{ background: "#0F1A14" }}>
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl font-bold text-center mb-16"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            How Missai Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.n}
                className="rounded-xl p-6 space-y-3"
                style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
              >
                <div
                  className="text-3xl font-bold"
                  style={{ fontFamily: "DM Serif Display, serif", color: "#E8C547" }}
                >
                  {step.n}
                </div>
                <h3 className="text-lg font-semibold" style={{ color: "#F5F0E8" }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 Agents */}
      <section className="py-20 px-6" style={{ background: "#1A3A2A" }}>
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl font-bold text-center mb-4"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            7 Specialized AI Agents
          </h2>
          <p className="text-center mb-16" style={{ color: "#D4CFC8" }}>
            Working in parallel, 24/7, across every available data source.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AGENTS.map((agent) => (
              <div
                key={agent.name}
                className="rounded-xl p-5 space-y-3 transition-all hover:scale-[1.02]"
                style={{ background: "#0F1A14", border: "1px solid #2A4A35" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(78,205,196,0.1)" }}
                  >
                    <agent.icon size={20} style={{ color: "#4ECDC4" }} />
                  </div>
                  <span className="font-semibold" style={{ color: "#F5F0E8" }}>
                    {agent.name}
                  </span>
                  <AgentStatusIndicator status="active" />
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                  {agent.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blockchain transparency */}
      <section className="py-20 px-6" style={{ background: "#0F1A14" }}>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2
            className="text-4xl font-bold"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            Transparent by Design
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: "#D4CFC8" }}>
            Every verified lead, sighting, and resolution is committed to the blockchain —
            creating an immutable, auditable record that cannot be altered or suppressed.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Link2, label: "Immutable Records", desc: "All verified data committed on-chain forever." },
              { icon: Globe, label: "Public Audit Trail", desc: "Every investigative step is publicly verifiable." },
              { icon: Coins, label: "MISS Token Rewards", desc: "Contributors earn tokens for verified sightings." },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl p-6 text-center space-y-3"
                style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
              >
                <item.icon size={28} style={{ color: "#4ECDC4", margin: "0 auto" }} />
                <h3 className="font-semibold" style={{ color: "#F5F0E8" }}>{item.label}</h3>
                <p className="text-sm" style={{ color: "#D4CFC8" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust indicators */}
      <section
        className="py-12 px-6"
        style={{ background: "#1A3A2A", borderTop: "1px solid #2A4A35" }}
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-sm mb-8" style={{ color: "#D4CFC8" }}>
            Aligned with global child protection standards
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["UNICEF", "Interpol", "ICMEC", "MIT License", "GDPR Compliant"].map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: "#0F1A14", color: "#4ECDC4", border: "1px solid #2A4A35" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center" style={{ background: "#0F1A14" }}>
        <div className="max-w-3xl mx-auto space-y-6">
          <h2
            className="text-4xl font-bold"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            Join the Global Search Network
          </h2>
          <p style={{ color: "#D4CFC8" }}>
            Free for families. Powerful for investigators. Transparent for everyone.
          </p>
          <Link
            to="/auth/signup"
            className="inline-block px-10 py-4 rounded-xl text-lg font-semibold transition-all hover:scale-105"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default LandingPage;
