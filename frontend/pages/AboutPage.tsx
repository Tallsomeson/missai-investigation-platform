import React from "react";
import Layout from "../components/Layout";
import { BookOpen, Target, Users, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            About Missai
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            The origin, mission, and team behind the global investigation platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { title: "Our Story", icon: BookOpen, href: "/about/story", description: "The founding story and why open source matters." },
            { title: "Our Mission", icon: Target, href: "/about/mission", description: "Universal access commitment and language justice." },
            { title: "Our Team", icon: Users, href: "/about/team", description: "Leadership profiles and AI researchers from 15 countries." },
            { title: "Impact & Sustainability", icon: Heart, href: "/about/impact", description: "Free-forever model and on-chain treasury disclosures." },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.href}
              className="p-8 rounded-3xl space-y-6 transition-all hover:scale-105 group"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <div className="p-4 rounded-2xl w-fit group-hover:scale-110 transition-transform" style={{ background: "rgba(78,205,196,0.1)" }}>
                <item.icon size={28} style={{ color: "#4ECDC4" }} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{item.title}</h3>
                <p style={{ color: "#D4CFC8" }} className="leading-relaxed">{item.description}</p>
              </div>
              <div className="flex items-center gap-2 font-bold" style={{ color: "#4ECDC4" }}>
                Learn More
                <ArrowRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
