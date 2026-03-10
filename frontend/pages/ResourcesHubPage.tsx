import React from "react";
import Layout from "../components/Layout";
import { FileText, Book, LayoutDashboard, Heart, Search, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const ResourcesHubPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Resources Hub
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Educational, research, and support content to empower every investigator.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Documentation", description: "Full platform documentation for all user types.", icon: FileText, href: "/resources/docs" },
            { title: "Blog", description: "Thought leadership, success features, and platform updates.", icon: Book, href: "/resources/blog" },
            { title: "Research & Reports", description: "Annual impact reports and AI ethics publications.", icon: Search, href: "/resources/reports" },
            { title: "Learning Center", description: "Training and certification for community contributors.", icon: LayoutDashboard, href: "/resources/learning" },
            { title: "Support Resources", description: "Mental health, legal, and crisis support directory.", icon: Heart, href: "/resources/support" },
          ].map((resource) => (
            <Link
              key={resource.title}
              to={resource.href}
              className="p-8 rounded-3xl space-y-6 transition-all hover:scale-105 group"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <div className="p-4 rounded-2xl w-fit group-hover:scale-110 transition-transform" style={{ background: "rgba(78,205,196,0.1)" }}>
                <resource.icon size={24} style={{ color: "#4ECDC4" }} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>{resource.title}</h3>
                <p style={{ color: "#D4CFC8" }} className="text-sm leading-relaxed">{resource.description}</p>
              </div>
              <div className="flex items-center gap-2 font-bold text-sm transition-all group-hover:gap-3" style={{ color: "#4ECDC4" }}>
                Explore
                <ExternalLink size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default ResourcesHubPage;
