import { FileText, Zap, Globe, Brain, Users, CheckCircle, ArrowRight, Shield, Lock, Link2 } from "lucide-react";
import { Link } from "react-router-dom";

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
    desc: "The Web Crawler agent uses Firecrawl v2 to scan thousands of sources. The Linguist scans social media in 103 languages. Intelligence correlates with known networks.",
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
    <div className="py-24 px-6" style={{ background: "#0F1A14" }}>
      <div className="max-w-5xl mx-auto space-y-24">
        <div className="text-center space-y-4">
          <h1
            className="text-5xl md:text-6xl font-bold"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            How Missai Works
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            A step-by-step visual explanation of the complete investigation journey from family submission to resolution.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 md:left-1/2 top-10 bottom-10 w-0.5"
            style={{ background: "linear-gradient(180deg, #E8C547, #4ECDC4)" }}
          />

          <div className="space-y-16 md:space-y-24">
            {STEPS.map((step, i) => (
              <div key={step.title} className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2"
                  style={{ background: "#1A3A2A", border: "2px solid #E8C547" }}>
                  <step.icon size={20} style={{ color: "#E8C547" }} />
                </div>
                
                <div className="w-full md:w-[45%] rounded-3xl p-8 space-y-4 transition-all hover:scale-[1.02]"
                  style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#E8C547" }}>
                      Step {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="h-px flex-1" style={{ background: "#2A4A35" }}></div>
                    <span className="text-xs font-medium" style={{ color: "#4ECDC4" }}>
                      {step.subtitle}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
                    {step.title}
                  </h3>
                  <p className="text-lg leading-relaxed" style={{ color: "#D4CFC8" }}>
                    {step.desc}
                  </p>
                </div>
                <div className="hidden md:block w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 rounded-[40px] space-y-12" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
           <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Agent Coordination</h2>
              <p style={{ color: "#D4CFC8" }}>Every investigation is managed by a recursive feedback loop between our 7 agents.</p>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {["Tracker", "Vision", "Linguist", "Web Crawler", "Pattern", "Intelligence", "Verification"].map((name, i) => (
                <div key={name} className="flex flex-col items-center gap-4 group">
                   <div className="w-16 h-16 rounded-2xl bg-[#0F1A14] border border-[#2A4A35] flex items-center justify-center transition-all group-hover:scale-110 group-hover:border-[#E8C547]">
                      <Zap size={24} className="text-[#E8C547]" />
                   </div>
                   <span className="text-xs font-bold text-white uppercase tracking-widest">{name}</span>
                </div>
              ))}
           </div>
           <div className="p-8 rounded-2xl bg-[#0F1A14] border border-[#2A4A35] flex flex-col md:flex-row gap-8 items-center">
              <div className="p-4 rounded-xl bg-[#E8C547]/10">
                <Shield size={32} className="text-[#E8C547]" />
              </div>
              <div className="space-y-2 flex-1">
                <h4 className="text-xl font-bold text-white">Privacy Protection</h4>
                <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                  We use advanced hashing and encryption to ensure that while the investigation is transparent, the personal details of survivors and families are protected according to GDPR and child protection standards.
                </p>
              </div>
              <Link to="/legal/privacy" className="text-sm font-bold text-[#E8C547] whitespace-nowrap flex items-center gap-1">
                Privacy Guide
                <ArrowRight size={14} />
              </Link>
           </div>
        </div>

        <div className="text-center space-y-8">
           <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Ready to Start?</h2>
           <Link
            to="/auth/signup"
            className="inline-block px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            Report a Case in 60 Seconds
          </Link>
        </div>
      </div>
    </div>
  </Layout>
);

export default HowItWorksPage;
