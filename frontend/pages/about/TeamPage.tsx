import React from "react";
import Layout from "../../components/Layout";
import { ArrowLeft, Users, Globe, Brain, Shield, User } from "lucide-react";
import { Link } from "react-router-dom";

const TEAM = [
  {
    category: "AI Research & Engineering",
    members: [
      { name: "Dr. Amara Okafor", role: "Chief AI Scientist", country: "Nigeria", bio: "Former researcher at Google Brain, specializing in multi-agent NLP and cultural context." },
      { name: "Chen Wei", role: "Lead Systems Architect", country: "Singapore", bio: "Expert in decentralized systems and high-throughput data processing pipelines." },
      { name: "Elena Rodriguez", role: "Computer Vision Lead", country: "Spain", bio: "PhD in Neural Networks, focused on age progression and low-light image enhancement." }
    ]
  },
  {
    category: "Human Rights & Advocacy",
    members: [
      { name: "Sarah Jenkins", role: "Policy & Ethics Director", country: "UK", bio: "Human rights lawyer with 15 years experience in child protection and data privacy." },
      { name: "Kofi Mensah", role: "Global Partnerships", country: "Ghana", bio: "Former NGO coordinator, building bridges between tech and on-the-ground responders." }
    ]
  },
  {
    category: "Advisors & Survivors",
    members: [
      { name: "Detective Mark Thorne", role: "Law Enforcement Advisor", country: "USA", bio: "Retired Interpol investigator specializing in cross-border human trafficking cases." },
      { name: "Maria Santos", role: "Survivor Advocate", country: "Brazil", bio: "Guiding our trauma-informed design process based on personal lived experience." }
    ]
  }
];

const TeamPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/about" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to About Hub
        </Link>

        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Our Team
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            A global collective of AI researchers, human rights advocates, and former law enforcement advisors from 15 countries.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl space-y-2 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>15</div>
            <p className="text-xs uppercase tracking-widest font-bold text-[#D4CFC8]">Countries Represented</p>
          </div>
          <div className="p-6 rounded-2xl space-y-2 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>45+</div>
            <p className="text-xs uppercase tracking-widest font-bold text-[#D4CFC8]">Total Contributors</p>
          </div>
          <div className="p-6 rounded-2xl space-y-2 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="text-3xl font-bold" style={{ color: "#E8C547" }}>100%</div>
            <p className="text-xs uppercase tracking-widest font-bold text-[#D4CFC8]">Mission Driven</p>
          </div>
        </div>

        <div className="space-y-20">
          {TEAM.map((group) => (
            <section key={group.category} className="space-y-10">
              <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{group.category}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {group.members.map((member) => (
                  <div key={member.name} className="p-6 rounded-3xl space-y-4 group transition-all hover:scale-[1.02]" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                    <div className="w-16 h-16 rounded-2xl bg-[#0F1A14] border border-[#2A4A35] flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                      <User size={32} className="text-[#4ECDC4]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{member.name}</h3>
                      <p className="text-sm font-bold" style={{ color: "#E8C547" }}>{member.role}</p>
                      <p className="text-xs text-[#4ECDC4] mt-1 uppercase tracking-widest">{member.country}</p>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>{member.bio}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="p-12 rounded-[40px] text-center space-y-8" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
           <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Want to Join Us?</h2>
           <p className="text-lg max-w-2xl mx-auto" style={{ color: "#D4CFC8" }}>We are always looking for passionate AI researchers, developers, and advocates to help us scale Missai globally.</p>
           <Link
            to="/get-involved/developers"
            className="inline-block px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            View Open Positions
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default TeamPage;
