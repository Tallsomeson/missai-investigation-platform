import React from "react";
import Layout from "../../components/Layout";
import { FileText, Book, Code, Users, ArrowLeft, Search, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const DocumentationPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-6xl mx-auto space-y-16">
        <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Resources Hub
        </Link>

        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              Documentation
            </h1>
            <p className="text-xl max-w-2xl" style={{ color: "#D4CFC8" }}>
              Everything you need to know about reporting cases, contributing sightings, and integrating with our API.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4CFC8]" />
            <input
              type="text"
              placeholder="Search docs..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#1A3A2A] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547]"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl space-y-6 bg-[#1A3A2A] border border-[#2A4A35]">
            <div className="p-3 rounded-xl bg-[#E8C547]/10 w-fit">
              <Users size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="text-2xl font-bold text-white">For Families</h3>
            <ul className="space-y-3">
              {["Reporting a Case", "Managing your Dashboard", "Privacy Settings", "Fundraising Guide"].map(item => (
                <li key={item} className="text-sm text-[#D4CFC8] hover:text-[#E8C547] cursor-pointer transition-colors flex items-center gap-2">
                  <FileText size={14} /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-3xl space-y-6 bg-[#1A3A2A] border border-[#2A4A35]">
            <div className="p-3 rounded-xl bg-[#4ECDC4]/10 w-fit">
              <Zap size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <h3 className="text-2xl font-bold text-white">For Contributors</h3>
            <ul className="space-y-3">
              {["Verification Standards", "Earning MISS Tokens", "Sighting Reporting", "Safety Guidelines"].map(item => (
                <li key={item} className="text-sm text-[#D4CFC8] hover:text-[#4ECDC4] cursor-pointer transition-colors flex items-center gap-2">
                  <FileText size={14} /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-3xl space-y-6 bg-[#1A3A2A] border border-[#2A4A35]">
            <div className="p-3 rounded-xl bg-[#E8C547]/10 w-fit">
              <Code size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="text-2xl font-bold text-white">For Developers</h3>
            <ul className="space-y-3">
              {["API Reference", "Agent SDK", "Smart Contracts", "Deployment Guide"].map(item => (
                <li key={item} className="text-sm text-[#D4CFC8] hover:text-[#E8C547] cursor-pointer transition-colors flex items-center gap-2">
                  <FileText size={14} /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-12 rounded-[40px] bg-[#0F1A14] border border-[#2A4A35] flex flex-col md:flex-row gap-12 items-center">
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-white">Ethical AI & Data Privacy</h2>
              <p className="text-[#D4CFC8] leading-relaxed">
                Our technical documentation includes deep dives into our Ethical AI Framework and data minimization protocols. We believe in transparency not just in our code, but in our methodologies.
              </p>
              <Link to="/legal/ethics" className="inline-flex items-center gap-2 text-sm font-bold text-[#E8C547]">
                View Ethical AI Docs <ArrowLeft size={14} className="rotate-180" />
              </Link>
           </div>
           <div className="w-full md:w-64 h-64 rounded-3xl bg-[#1A3A2A] border border-[#2A4A35] flex items-center justify-center">
              <Shield size={64} className="text-[#2A4A35]" />
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default DocumentationPage;
