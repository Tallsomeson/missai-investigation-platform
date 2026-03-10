import React from "react";
import Layout from "../../components/Layout";
import { Star, ArrowLeft, ExternalLink, Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const CASE_STUDIES = [
  {
    id: "case-01",
    title: "The 24-Hour Reunion: Lagos, Nigeria",
    date: "Feb 2026",
    location: "Lagos, Nigeria",
    description: "A 14-year-old child was identified by our Vision and Linguist agents within 14 hours of the report being filed. The system flagged a sighting on a local community forum that matched the child's age-progressed profile.",
    tags: ["Vision Agent", "Linguist Agent", "Fastest Recovery"]
  },
  {
    id: "case-02",
    title: "Cross-Border Recovery: Southeast Asia",
    date: "Jan 2026",
    location: "Bangkok / Phnom Penh",
    description: "Our Tracker and Pattern Recognition agents identified a suspicious movement pattern across the Thai-Cambodian border that correlated with three missing person reports. Local NGOs were alerted and all three individuals were safely recovered.",
    tags: ["Tracker Agent", "Pattern Recognition", "Cross-Border"]
  },
  {
    id: "case-03",
    title: "Cold Case Resolution: 5 Years Later",
    date: "Dec 2025",
    location: "Cape Town, South Africa",
    description: "Using our advanced Age Progression model, the Vision agent matched a recent public photo from a community event to a report filed 5 years ago. The family was reunited after years of searching.",
    tags: ["Age Progression", "Vision Agent", "Cold Case"]
  }
];

const CaseStudiesPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-12">
        <Link to="/success-stories" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Success Stories Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Case Studies
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Detailed technical and humanitarian breakdowns of our most impactful investigations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {CASE_STUDIES.map((study) => (
            <div key={study.id} className="p-8 rounded-[32px] space-y-6" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full w-fit bg-[#E8C547]/10 text-[#E8C547] text-[10px] font-bold uppercase tracking-widest">
                    Verified Resolution
                  </div>
                  <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{study.title}</h2>
                </div>
                <div className="flex items-center gap-4 text-sm" style={{ color: "#9E9A96" }}>
                  <span className="flex items-center gap-1"><Calendar size={14} /> {study.date}</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> {study.location}</span>
                </div>
              </div>

              <p className="text-lg leading-relaxed" style={{ color: "#D4CFC8" }}>{study.description}</p>

              <div className="flex flex-wrap gap-2">
                {study.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#0F1A14", color: "#4ECDC4", border: "1px solid #2A4A35" }}>{tag}</span>
                ))}
              </div>

              <div className="h-px bg-[#2A4A35]"></div>

              <button className="flex items-center gap-2 text-sm font-bold transition-all hover:gap-3" style={{ color: "#E8C547" }}>
                Read Full Technical Breakdown
                <ExternalLink size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CaseStudiesPage;
