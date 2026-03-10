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
  ArrowRight,
  Github,
  Star,
  MessageCircle,
} from "lucide-react";

const AGENTS = [
  { name: "Tracker", icon: MapPin, desc: "Geospatial tracking across transit networks, border crossings, and surveillance zones.", href: "/features/tracker" },
  { name: "Vision", icon: Eye, desc: "Facial recognition, age progression modeling, and image matching across 2.3M public databases.", href: "/features/vision" },
  { name: "Linguist", icon: Languages, desc: "Multi-language NLP scanning of social media, news, and public posts in 103 languages.", href: "/features/linguist" },
  { name: "Web Crawler", icon: Globe, desc: "Real-time web intelligence using Firecrawl v2 to discover mentions across 10,000+ sources.", href: "/features/web-crawler" },
  { name: "Pattern Recognition", icon: Brain, desc: "Cluster analysis of disappearance patterns, time-series modeling, and behavioral profiling.", href: "/features/pattern-recognition" },
  { name: "Intelligence", icon: Network, desc: "Cross-case correlation with known trafficking routes, hotspots, and law enforcement data.", href: "/features/intelligence" },
  { name: "Verification", icon: Shield, desc: "Multi-source cross-referencing with Interpol I-24/7 and on-chain commitment of verified data.", href: "/features/verification" },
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

  const [demoStep, setDemoStep] = useState(0);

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

      {/* Interactive Demo */}
      <section className="py-24 px-6" style={{ background: "#0F1A14" }}>
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              See the Agents Activate
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "#D4CFC8" }}>
              When a report is filed, our 7-agent system activates instantly. Watch how they coordinate in real-time to surface intelligence.
            </p>
            <div className="space-y-4">
              {[
                "Families report a case for free",
                "Agents begin scanning global data",
                "Leads are verified and committed on-chain"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3" style={{ color: "#D4CFC8" }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#2A4A35", color: "#E8C547" }}>
                    {i + 1}
                  </div>
                  {text}
                </div>
              ))}
            </div>
            <button 
              onClick={() => setDemoStep((prev) => (prev + 1) % 4)}
              className="px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              {demoStep === 0 ? "Start Interactive Demo" : "Next Step"}
            </button>
          </div>
          
          <div className="w-full lg:w-[450px] aspect-square rounded-3xl p-8 flex flex-col justify-center items-center relative" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            {demoStep === 0 && (
              <div className="text-center space-y-4 animate-in fade-in zoom-in">
                <div className="w-16 h-16 rounded-full bg-[#E8C547]/10 flex items-center justify-center mx-auto">
                  <MessageCircle size={32} style={{ color: "#E8C547" }} />
                </div>
                <h3 className="text-xl font-bold text-white">Ready to Report?</h3>
                <p className="text-sm text-[#D4CFC8]">Start the demo to see the investigation pipeline in action.</p>
              </div>
            )}
            {demoStep === 1 && (
              <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4">
                <div className="text-[#E8C547] font-mono text-sm mb-4">INGESTING REPORT...</div>
                <div className="w-full h-2 bg-[#0F1A14] rounded-full overflow-hidden">
                  <div className="h-full bg-[#E8C547] animate-progress-fast" style={{ width: "60%" }}></div>
                </div>
                <p className="text-sm text-white">Tracker agent assigning tasks to specialized sub-agents.</p>
              </div>
            )}
            {demoStep === 2 && (
              <div className="grid grid-cols-2 gap-4 w-full animate-in fade-in zoom-in">
                {AGENTS.slice(0, 4).map((a) => (
                  <div key={a.name} className="p-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] flex items-center gap-2">
                    <a.icon size={16} className="text-[#4ECDC4]" />
                    <span className="text-xs text-white truncate">{a.name} ACTIVE</span>
                  </div>
                ))}
                <div className="col-span-2 text-center text-[10px] text-[#4ECDC4] font-mono mt-2 animate-pulse">
                  SCANNING 10,000+ SOURCES...
                </div>
              </div>
            )}
            {demoStep === 3 && (
              <div className="text-center space-y-4 animate-in fade-in zoom-in">
                <div className="w-16 h-16 rounded-full bg-[#4ECDC4]/10 flex items-center justify-center mx-auto">
                  <Link2 size={32} style={{ color: "#4ECDC4" }} />
                </div>
                <h3 className="text-xl font-bold text-white">Intelligence Verified</h3>
                <p className="text-sm text-[#D4CFC8]">Lead committed to blockchain at block #829103.</p>
                <Link to="/auth/signup" className="text-xs font-bold text-[#E8C547] underline">Create Real Report</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7 Agents Highlights */}
      <section className="py-24 px-6" style={{ background: "#1A3A2A" }}>
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              The Intelligence Layer
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#D4CFC8" }}>
              Seven specialized agents working in a recursive feedback loop to solve the most complex cases.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AGENTS.map((agent) => (
              <Link 
                key={agent.name}
                to={agent.href}
                className="group p-6 rounded-2xl space-y-4 transition-all hover:scale-105"
                style={{ background: "#0F1A14", border: "1px solid #2A4A35" }}
              >
                <div className="p-3 rounded-xl w-fit group-hover:scale-110 transition-transform" style={{ background: "rgba(78,205,196,0.1)" }}>
                  <agent.icon size={24} style={{ color: "#4ECDC4" }} />
                </div>
                <h3 className="text-xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{agent.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>{agent.desc}</p>
                <div className="flex items-center gap-2 text-xs font-bold transition-all group-hover:gap-3" style={{ color: "#E8C547" }}>
                  Learn More
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blockchain Section */}
      <section className="py-24 px-6" style={{ background: "#0F1A14" }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2 rounded-3xl overflow-hidden aspect-video bg-[#1A3A2A] border border-[#2A4A35] flex items-center justify-center p-8">
             <div className="space-y-4 w-full">
                {[
                  { label: "Case Created", time: "2m ago", hash: "0x82f...a1e" },
                  { label: "Sighting Verified", time: "1h ago", hash: "0x12d...9b2" },
                  { label: "Milestone Reached", time: "4h ago", hash: "0x99a...c43" }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-[#0F1A14] border border-[#2A4A35] animate-in slide-in-from-right" style={{ animationDelay: `${i * 0.2}s` }}>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#4ECDC4]"></div>
                      <span className="text-xs font-bold text-white">{item.label}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#4ECDC4]">{item.hash}</span>
                  </div>
                ))}
             </div>
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              Immutability as a Human Right
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "#D4CFC8" }}>
              Traditional investigations often suffer from data silos and lack of transparency. Missai uses blockchain to create a permanent, public audit trail for every case.
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <CheckCircle size={20} className="text-[#4ECDC4] shrink-0" />
                <span style={{ color: "#D4CFC8" }}>Immutable case history prevents data tampering or suppression.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle size={20} className="text-[#4ECDC4] shrink-0" />
                <span style={{ color: "#D4CFC8" }}>On-chain rewards incentivize global community contribution.</span>
              </li>
            </ul>
            <Link 
              to="/blockchain"
              className="inline-flex items-center gap-2 font-bold" 
              style={{ color: "#E8C547" }}
            >
              Explore the Transparency Layer
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6" style={{ background: "#1A3A2A" }}>
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Family Testimonials
          </h2>
          <div className="p-10 rounded-3xl bg-[#0F1A14] border border-[#2A4A35] relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#E8C547] flex items-center justify-center text-black font-serif text-3xl">“</div>
            <p className="text-xl italic leading-relaxed mb-8" style={{ color: "#D4CFC8" }}>
              "When our son went missing, we felt invisible. Missai gave us a voice and a global team of experts that never stopped searching. Seeing the investigation move forward in real-time gave us hope when we had none."
            </p>
            <div className="space-y-1">
              <div className="font-bold text-white">The Adeyemi Family</div>
              <div className="text-sm text-[#4ECDC4]">Reunited in Lagos, 2025</div>
            </div>
          </div>
          <Link to="/success-stories" className="inline-flex items-center gap-2 font-bold" style={{ color: "#E8C547" }}>
            View More Success Stories
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Open Source Hub CTA */}
      <section className="py-24 px-6" style={{ background: "#0F1A14" }}>
        <div className="max-w-5xl mx-auto p-12 rounded-[40px] flex flex-col md:flex-row items-center gap-12" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full w-fit bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-[#E8C547]">
              Open Source
            </div>
            <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              Built as a Digital Public Good
            </h2>
            <p className="text-lg" style={{ color: "#D4CFC8" }}>
              Missai is open-source and community-driven. Help us build the future of humanitarian technology.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Star size={18} className="text-[#E8C547]" />
                <span className="font-bold text-white">1.2k Stars</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={18} className="text-[#4ECDC4]" />
                <span className="font-bold text-white">150+ Contributors</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 shrink-0 w-full md:w-auto">
            <a 
              href="https://github.com/missai" 
              className="px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all hover:scale-105"
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              <Github size={20} />
              Fork on GitHub
            </a>
            <Link 
              to="/open-source" 
              className="px-8 py-4 rounded-xl font-bold border border-[#2A4A35] text-white flex items-center justify-center gap-2 hover:bg-white/5 transition-all"
            >
              Developer Hub
              <ArrowRight size={18} />
            </Link>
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
    </Layout>
  );
};

export default LandingPage;
