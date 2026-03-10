import React from "react";
import Layout from "../../components/Layout";
import { BookOpen, GraduationCap, Trophy, ArrowLeft, CheckCircle, Clock, Globe, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const COURSES = [
  {
    title: "Ethical Search & Verification",
    duration: "2 hours",
    level: "Beginner",
    desc: "Learn the fundamentals of sighting reporting, multi-source verification, and ethical data handling."
  },
  {
    title: "Trauma-Informed Communication",
    duration: "3 hours",
    level: "Intermediate",
    desc: "Best practices for interacting with families and survivors in crisis situations."
  },
  {
    title: "Advanced Digital Tracking",
    duration: "5 hours",
    level: "Advanced",
    desc: "A deep dive into how our 7-agent pipeline works and how to interpret complex AI intelligence leads."
  }
];

const LearningCenterPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Resources Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Learning Center
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Free training and certification for community contributors and humanitarian professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#E8C547]/10 flex items-center justify-center mx-auto">
              <GraduationCap size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="font-bold text-white">Get Certified</h3>
            <p className="text-xs text-[#D4CFC8]">Earn badges and increase your contributor trust score.</p>
          </div>
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#4ECDC4]/10 flex items-center justify-center mx-auto">
              <BookOpen size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <h3 className="font-bold text-white">Free Courses</h3>
            <p className="text-xs text-[#D4CFC8]">Access expert-led training at no cost, ever.</p>
          </div>
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#E8C547]/10 flex items-center justify-center mx-auto">
              <Trophy size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="font-bold text-white">Impact Rewards</h3>
            <p className="text-xs text-[#D4CFC8]">Top students gain access to priority search tasks.</p>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Course Catalog</h2>
          <div className="grid gap-6">
            {COURSES.map((course) => (
              <div key={course.title} className="p-8 rounded-3xl bg-[#0F1A14] border border-[#2A4A35] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group transition-all hover:border-[#4ECDC4]">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[#4ECDC4]">
                    <span className="bg-[#4ECDC4]/10 px-2 py-1 rounded-full">{course.level}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "DM Serif Display, serif" }}>{course.title}</h3>
                  <p className="text-sm text-[#D4CFC8] leading-relaxed max-w-2xl">{course.desc}</p>
                </div>
                <button className="px-8 py-3 rounded-xl bg-[#1A3A2A] text-white font-bold text-sm transition-all hover:bg-[#E8C547] hover:text-[#0F1A14]">
                  Start Course
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 rounded-[40px] bg-[#1A3A2A] border border-[#2A4A35] space-y-8">
           <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="p-4 rounded-2xl bg-[#E8C547]/10">
                 <Shield size={32} className="text-[#E8C547]" />
              </div>
              <div className="space-y-1">
                 <h3 className="text-2xl font-bold text-white">Trust & Safety Certification</h3>
                 <p className="text-[#D4CFC8]">Required for all verified community contributors.</p>
              </div>
           </div>
           <div className="grid md:grid-cols-2 gap-6">
              {[
                "Cultural Sensitivity & Language Justice",
                "Data Privacy & GDPR-K Compliance",
                "Working with Law Enforcement",
                "Misinformation & Deepfake Detection"
              ].map(item => (
                <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-[#0F1A14] border border-[#2A4A35]">
                   <CheckCircle size={18} className="text-[#4ECDC4]" />
                   <span className="text-sm text-white font-bold">{item}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default LearningCenterPage;
