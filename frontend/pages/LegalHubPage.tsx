import React from "react";
import Layout from "../components/Layout";
import { FileText, Shield, UserCheck, Book, Scale, Code } from "lucide-react";
import { Link } from "react-router-dom";

const LegalHubPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Legal Hub
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Transparent policies on data privacy, ethics, and child protection.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Terms of Service", icon: FileText, href: "/legal/terms", description: "Our standard terms of use for the platform." },
            { title: "Privacy Policy", icon: Shield, href: "/legal/privacy", description: "GDPR, CCPA, and POPIA compliant privacy practices." },
            { title: "Security & Compliance", icon: UserCheck, href: "/legal/security", description: "SOC 2 compliance and security audit reports." },
            { title: "Ethical AI Framework", icon: Book, href: "/legal/ethics", description: "Our commitment to fair and transparent AI." },
            { title: "Child Protection", icon: Scale, href: "/legal/child-protection", description: "COPPA compliant policies and child safety protocols." },
            { title: "Open Source License", icon: Code, href: "/legal/open-source", description: "MIT license and smart contract audit reports." },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.href}
              className="p-8 rounded-3xl space-y-6 transition-all hover:scale-105 group"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <div className="p-4 rounded-2xl w-fit group-hover:scale-110 transition-transform" style={{ background: "rgba(78,205,196,0.1)" }}>
                <item.icon size={24} style={{ color: "#4ECDC4" }} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{item.title}</h3>
                <p style={{ color: "#D4CFC8" }} className="text-sm leading-relaxed">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default LegalHubPage;
