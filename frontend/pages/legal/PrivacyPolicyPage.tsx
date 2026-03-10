import React from "react";
import Layout from "../../components/Layout";
import { Shield, Lock, Eye, CheckCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const PrivacyPolicyPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <Link to="/legal" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Legal Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Privacy Policy
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Last Updated: March 10, 2026
          </p>
        </div>

        <div className="p-8 rounded-3xl space-y-6" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[#4ECDC4]/10">
              <Shield size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>Our Commitment</h2>
              <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
                Missai is built as a Digital Public Good. We are committed to protecting the privacy of missing persons, their families, and our community of contributors. We adhere to global standards including GDPR, CCPA, and UNICEF's child protection guidelines.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <section className="space-y-4">
            <h3 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>1. Data Collection</h3>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              We collect information necessary to conduct missing person investigations:
            </p>
            <ul className="list-disc list-inside space-y-2" style={{ color: "#D4CFC8" }}>
              <li>Missing person details (name, age, photos, description).</li>
              <li>Last known location and date.</li>
              <li>Reporter contact information (encrypted and private).</li>
              <li>On-chain metadata (hashes and timestamps).</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h3 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>2. How We Use Data</h3>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              Data is used exclusively for:
            </p>
            <ul className="list-disc list-inside space-y-2" style={{ color: "#D4CFC8" }}>
              <li>Activating AI agents to search for leads.</li>
              <li>Alerting law enforcement and NGO partners.</li>
              <li>Displaying public case profiles (only with explicit consent).</li>
              <li>Verifying community sightings.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h3 className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>3. Data Security</h3>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              We use enterprise-grade encryption for all sensitive data. Personally Identifiable Information (PII) is never stored on the public blockchain — only cryptographic hashes for verification purposes.
            </p>
          </section>
        </div>

        <div className="p-8 rounded-3xl text-center space-y-4" style={{ background: "#0F1A14", border: "1px solid #2A4A35" }}>
          <h4 className="font-bold text-white">Have questions about your data?</h4>
          <p className="text-sm" style={{ color: "#D4CFC8" }}>Contact our Privacy Officer at privacy@missai.org</p>
        </div>
      </div>
    </Layout>
  );
};

export default PrivacyPolicyPage;
