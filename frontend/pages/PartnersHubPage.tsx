import React from "react";
import Layout from "../components/Layout";
import { Shield, Globe, Cpu, Book, Handshake } from "lucide-react";
import { Link } from "react-router-dom";

const PartnersHubPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Partners Hub
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Strategic global partnerships driving investigation impact and humanitarian scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "NGO Partners", icon: Globe, href: "/partners/ngos", description: "UNICEF, ICMEC, and local NGOs around the world." },
            { title: "Law Enforcement", icon: Shield, href: "/partners/law-enforcement", description: "Interpol and national police API partnerships." },
            { title: "Technology Partners", icon: Cpu, href: "/partners/technology", description: "Google Cloud, Firecrawl, and blockchain infrastructure." },
            { title: "Academic Partners", icon: Book, href: "/partners/academic", description: "University research and ethics collaboration." },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.href}
              className="p-8 rounded-3xl space-y-6 transition-all hover:scale-105 group"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <div className="p-4 rounded-2xl w-fit group-hover:scale-110 transition-transform" style={{ background: "rgba(232,197,71,0.1)" }}>
                <item.icon size={28} style={{ color: "#E8C547" }} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{item.title}</h3>
                <p style={{ color: "#D4CFC8" }} className="text-sm leading-relaxed">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="p-10 rounded-3xl flex flex-col md:flex-row items-center gap-10" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Become a Partner</h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              Join our global network of humanitarian and technical partners. We offer customized integration models for NGOs, law enforcement agencies, and technology providers.
            </p>
            <Link 
              to="/partners/join"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105" 
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              <Handshake size={20} />
              Apply for Partnership
            </Link>
          </div>
          <div className="w-full md:w-80 h-64 rounded-2xl bg-gray-800 shrink-0 flex items-center justify-center text-gray-500">
            [Partner Image]
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PartnersHubPage;
