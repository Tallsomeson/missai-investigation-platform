import React from "react";
import Layout from "../../components/Layout";
import { Heart, Shield, Phone, MessageCircle, ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const SupportResourcesPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Resources Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Support Resources
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Mental health, legal, and crisis support directory for families and survivors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="p-3 rounded-xl bg-[#4ECDC4]/10 w-fit">
              <Heart size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <h2 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>Mental Health Support</h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed text-sm">
              Connecting you with professional counselors specialized in trauma and missing person cases.
            </p>
            <button className="flex items-center gap-2 text-xs font-bold" style={{ color: "#E8C547" }}>
              Find a Counselor
              <ExternalLink size={14} />
            </button>
          </div>
          <div className="p-8 rounded-3xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="p-3 rounded-xl bg-[#E8C547]/10 w-fit">
              <Shield size={24} style={{ color: "#E8C547" }} />
            </div>
            <h2 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>Legal Aid</h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed text-sm">
              Free legal guidance for families navigating cross-border investigations and custody issues.
            </p>
            <button className="flex items-center gap-2 text-xs font-bold" style={{ color: "#E8C547" }}>
              Request Legal Aid
              <ExternalLink size={14} />
            </button>
          </div>
        </div>

        <div className="p-8 rounded-3xl space-y-6" style={{ background: "#0F1A14", border: "1px solid #2A4A35" }}>
          <h3 className="text-xl font-bold text-white">24/7 Crisis Hotlines</h3>
          <div className="space-y-4">
            {[
              { name: "Global Missing Children's Network", phone: "+1 800 843 5678" },
              { name: "International Committee of the Red Cross", phone: "+41 22 734 60 01" },
              { name: "Missing Persons International", phone: "+44 20 7000 0000" }
            ].map(item => (
              <div key={item.name} className="flex justify-between items-center p-4 rounded-xl bg-[#1A3A2A]">
                <span className="text-sm font-bold text-white">{item.name}</span>
                <a href={`tel:${item.phone}`} className="flex items-center gap-2 text-sm font-mono text-[#4ECDC4]">
                  <Phone size={14} />
                  {item.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SupportResourcesPage;
