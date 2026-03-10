import React from "react";
import Layout from "../../components/Layout";
import { Shield, Lock, Heart, CheckCircle, ArrowLeft, Scale, Users } from "lucide-react";
import { Link } from "react-router-dom";

const ChildProtectionPolicyPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/legal" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Legal Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Child Protection Policy
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Our commitment to the safety and well-being of the most vulnerable.
          </p>
        </div>

        <div className="p-8 rounded-3xl space-y-6 leading-relaxed" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#4ECDC4]/10">
              <Heart size={24} style={{ color: "#4ECDC4" }} />
            </div>
            <h2 className="text-2xl font-bold text-white">Children First</h2>
          </div>
          <p style={{ color: "#D4CFC8" }}>
            The majority of missing person cases globally involve children. Missai's platform is designed from the ground up to provide specialized protection for minors, adhering to COPPA, GDPR-K, and UNICEF's child safeguarding standards.
          </p>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Key Protection Measures</h2>
            <div className="space-y-4">
              {[
                { title: "Limited Public Exposure", desc: "Child photos and details are only made public with verified parental or legal guardian consent." },
                { title: "Trauma-Informed Reporting", desc: "Our reporting tools are designed to be used by families in crisis, with immediate links to support resources." },
                { title: "Restricted Access", desc: "Sensitive case data is only accessible to verified NGO partners and law enforcement agencies." },
                { title: "Zero Data Commercialization", desc: "We never sell or use child data for any purpose other than finding the missing person." }
              ].map(item => (
                <div key={item.title} className="flex gap-6 p-6 rounded-2xl bg-[#0F1A14] border border-[#2A4A35]">
                  <div className="p-3 rounded-xl bg-[#E8C547]/10 h-fit">
                    <CheckCircle size={20} style={{ color: "#E8C547" }} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-[#D4CFC8] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-8 rounded-[40px] space-y-6 bg-[#1A3A2A]/50 border border-[#2A4A35]">
            <h3 className="text-2xl font-bold text-white">Reporting Misconduct</h3>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              If you suspect any misuse of the platform or have concerns about a specific case involving a minor, please use our priority escalation channel. All child protection reports are reviewed by our Ethics Director within 4 hours.
            </p>
            <div className="flex gap-4">
              <Link to="/support/report" className="px-6 py-3 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold text-sm">Priority Child Protection Report</Link>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default ChildProtectionPolicyPage;
