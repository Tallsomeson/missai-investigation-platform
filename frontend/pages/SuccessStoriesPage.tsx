import React from "react";
import Layout from "../components/Layout";
import { Heart, Globe, Users, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SuccessStoriesPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Success Stories
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Real humanitarian impact through verified reunion stories and community-driven investigations.
          </p>
        </div>

        <div className="p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full w-fit" style={{ background: "rgba(232,197,71,0.1)", color: "#E8C547" }}>
              <Star size={14} />
              <span className="text-xs font-bold uppercase tracking-wider">Featured Story</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              The 24-Hour Reunion: How Agent Coordination Saved a Life in Lagos
            </h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              When a child went missing in Lagos, our Linguist and Vision agents worked together to identify a sighting report from a local forum and verify it using facial recognition within hours.
            </p>
            <Link 
              to="/success-stories/case-studies"
              className="inline-flex items-center gap-2 font-bold" 
              style={{ color: "#E8C547" }}
            >
              Read Full Case Study
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="w-full md:w-64 h-64 rounded-2xl bg-gray-800 shrink-0 flex items-center justify-center text-gray-500">
            [Story Image]
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "For Families", icon: Heart, href: "/success-stories/families", description: "Video and written testimonials from reunited families." },
            { title: "Case Studies", icon: Star, href: "/success-stories/case-studies", description: "Detailed technical and human breakdowns of investigations." },
            { title: "Regional Impact", icon: Globe, href: "/success-stories/regions", description: "Success stories from Africa, Asia, and beyond." },
            { title: "Global Statistics", icon: Users, href: "/success-stories/statistics", description: "Live impact dashboard and performance metrics." },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.href}
              className="p-6 rounded-2xl space-y-4 transition-all hover:scale-105"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <div className="p-3 rounded-xl w-fit" style={{ background: "rgba(78,205,196,0.1)" }}>
                <item.icon size={24} style={{ color: "#4ECDC4" }} />
              </div>
              <h3 className="text-xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{item.title}</h3>
              <p className="text-sm" style={{ color: "#D4CFC8" }}>{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default SuccessStoriesPage;
