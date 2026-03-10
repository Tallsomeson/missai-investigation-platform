import React from "react";
import Layout from "../../components/Layout";
import { Shield, Lock, Eye, CheckCircle, ArrowLeft, FileCheck, Server } from "lucide-react";
import { Link } from "react-router-dom";

const SecurityCompliancePage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/legal" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Legal Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Security & Compliance
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Ensuring the highest standards of data protection for humanitarian operations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#E8C547]/10 flex items-center justify-center mx-auto">
              <Lock size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="font-bold text-white">SOC 2 Type II</h3>
            <p className="text-xs text-[#D4CFC8]">Enterprise-grade security controls and audit history.</p>
          </div>
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#4ECDC4]/10 flex items-center justify-center mx-auto">
              <Shield size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <h3 className="font-bold text-white">GDPR Compliant</h3>
            <p className="text-xs text-[#D4CFC8]">Strict data privacy and "Right to be Forgotten" protocols.</p>
          </div>
          <div className="p-8 rounded-3xl space-y-4 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-2xl bg-[#E8C547]/10 flex items-center justify-center mx-auto">
              <FileCheck size={24} style={{ color: "#E8C547" }} />
            </div>
            <h3 className="font-bold text-white">MIT Licensed</h3>
            <p className="text-xs text-[#D4CFC8]">Open source architecture for community audit.</p>
          </div>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Data Infrastructure</h2>
            <div className="p-8 rounded-[40px] space-y-6 bg-[#0F1A14] border border-[#2A4A35]">
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-[#4ECDC4]/10 h-fit shrink-0">
                  <Server size={24} style={{ color: "#4ECDC4" }} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Distributed & Encrypted</h4>
                  <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                    We use multi-region cloud infrastructure with end-to-end encryption. Personally Identifiable Information (PII) is encrypted at rest using AES-256 and in transit via TLS 1.3.
                  </p>
                </div>
              </div>
              <div className="h-px bg-[#2A4A35]"></div>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-[#E8C547]/10 h-fit shrink-0">
                  <CheckCircle size={24} style={{ color: "#E8C547" }} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Blockchain Integrity</h4>
                  <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                    While sensitive data is off-chain, we use cryptographic hashes on the Polygon/Base blockchains to provide an immutable audit trail of investigation milestones and sighting verifications.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Vulnerability Disclosure</h2>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              We welcome security researchers and ethical hackers. If you discover a vulnerability in our platform, please report it through our Bug Bounty program. We are committed to patching all high-priority issues within 24 hours.
            </p>
            <div className="flex gap-4">
              <Link to="/support/report" className="px-6 py-3 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold text-sm">Submit a Security Report</Link>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default SecurityCompliancePage;
