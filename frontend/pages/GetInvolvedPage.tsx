import React from "react";
import Layout from "../components/Layout";
import { Heart, Users, Shield, Code, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const GetInvolvedPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Get Involved
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Four pathways to help us find every missing person, everywhere.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "For Families",
              description: "Free case reporting, 24/7 support, and family-led fundraising tools.",
              icon: Heart,
              href: "/get-involved/families",
              color: "#E8C547",
            },
            {
              title: "For Volunteers",
              description: "Become a verified contributor, subscribe to alerts, and earn MISS tokens.",
              icon: Users,
              href: "/get-involved/volunteers",
              color: "#4ECDC4",
            },
            {
              title: "For Organizations",
              description: "NGO and law enforcement partnership models with API access.",
              icon: Shield,
              href: "/get-involved/organizations",
              color: "#E8C547",
            },
            {
              title: "For Developers",
              description: "Contribute to our open-source agent framework and blockchain layer.",
              icon: Code,
              href: "/get-involved/developers",
              color: "#4ECDC4",
            },
          ].map((path) => (
            <Link
              key={path.title}
              to={path.href}
              className="p-8 rounded-3xl space-y-6 transition-all hover:scale-105 group"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <div className="p-4 rounded-2xl w-fit transition-transform group-hover:scale-110" style={{ background: "rgba(232,197,71,0.1)" }}>
                <path.icon size={32} style={{ color: path.color }} />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{path.title}</h3>
                <p style={{ color: "#D4CFC8" }} className="leading-relaxed">{path.description}</p>
              </div>
              <div className="flex items-center gap-2 font-bold" style={{ color: path.color }}>
                Get Started
                <ArrowRight size={18} />
              </div>
            </Link>
          ))}
        </div>

        <div className="p-10 rounded-3xl text-center space-y-6" style={{ background: "#E8C547", color: "#0F1A14" }}>
          <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif" }}>Not sure where to start?</h2>
          <p className="text-lg opacity-80 max-w-2xl mx-auto">
            Our mission depends on the collective efforts of the community. Every contribution, whether technical or on the ground, counts.
          </p>
          <Link
            to="/auth/signup"
            className="inline-block px-10 py-4 rounded-xl font-bold text-lg bg-black text-white hover:scale-105 transition-all"
          >
            Create Your Account
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default GetInvolvedPage;
