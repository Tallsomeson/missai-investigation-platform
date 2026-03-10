import React from "react";
import Layout from "../../components/Layout";

const WebCrawlerPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Web Crawler Agent
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#D4CFC8" }}>
            Ethical data aggregation from social media, news, and community forums.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Source Coverage</h2>
            <p style={{ color: "#D4CFC8" }}>
              Our Web Crawler monitors 5,000+ global news sources and local forums to identify potential sightings and reports.
            </p>
          </div>
          <div className="p-8 rounded-2xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Ethical Data Handling</h2>
            <p style={{ color: "#D4CFC8" }}>
              Compliant with robots.txt and privacy standards, ensuring data collection is strictly limited to information necessary for finding missing persons.
            </p>
          </div>
        </div>

        <div className="text-center">
          <button className="px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105" style={{ background: "#E8C547", color: "#0F1A14" }}>
            View Our Ethical Data Policy
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default WebCrawlerPage;
