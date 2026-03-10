import React, { useState } from "react";
import Layout from "../../components/Layout";
import { Handshake, ArrowLeft, Send, CheckCircle, Globe, Shield, Cpu, Book } from "lucide-react";
import { Link } from "react-router-dom";

const JoinPartnershipPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    org_name: "",
    org_type: "ngo",
    contact_name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/partners" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Partners Hub
        </Link>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
                Join the Network
              </h1>
              <p className="text-xl" style={{ color: "#D4CFC8" }}>
                Apply to become a verified partner and help us bring more people home.
              </p>
            </div>

            <div className="space-y-6">
               {[
                 { title: "NGOs", icon: Globe, desc: "Subsidized access and volunteer coordination tools." },
                 { title: "Law Enforcement", icon: Shield, desc: "Secure API access and classified lead queues." },
                 { title: "Technology", icon: Cpu, desc: "Infrastructure and AI research collaboration." },
                 { title: "Academic", icon: Book, desc: "Data access for ethics and impact research." }
               ].map(item => (
                 <div key={item.title} className="flex gap-4 p-4 rounded-2xl bg-[#1A3A2A]/50 border border-[#2A4A35]">
                    <div className="p-3 rounded-xl bg-[#E8C547]/10 h-fit">
                       <item.icon size={20} className="text-[#E8C547]" />
                    </div>
                    <div>
                       <h4 className="font-bold text-white">{item.title}</h4>
                       <p className="text-xs text-[#D4CFC8]">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="p-8 rounded-[40px] bg-[#1A3A2A] border border-[#2A4A35] relative overflow-hidden">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in">
                <div className="w-20 h-20 rounded-full bg-[#4ECDC4]/10 flex items-center justify-center">
                  <CheckCircle size={48} className="text-[#4ECDC4]" />
                </div>
                <h3 className="text-2xl font-bold text-white">Application Sent</h3>
                <p style={{ color: "#D4CFC8" }}>Our partnership team will review your application and get back to you within 48 hours.</p>
                <button onClick={() => setSubmitted(false)} className="text-sm font-bold text-[#E8C547]">Send another application</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">Organization Name</label>
                  <input
                    required
                    type="text"
                    value={formData.org_name}
                    onChange={e => setFormData({ ...formData, org_name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547] transition-colors"
                    placeholder="Global Search NGO"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">Organization Type</label>
                  <select
                    value={formData.org_type}
                    onChange={e => setFormData({ ...formData, org_type: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547] transition-colors"
                  >
                    <option value="ngo">NGO / Charity</option>
                    <option value="le">Law Enforcement</option>
                    <option value="tech">Technology Partner</option>
                    <option value="academic">Academic / Research</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">Contact Name</label>
                  <input
                    required
                    type="text"
                    value={formData.contact_name}
                    onChange={e => setFormData({ ...formData, contact_name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547] transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">Email Address</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547] transition-colors"
                    placeholder="jane@organization.org"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">How can we collaborate?</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547] transition-colors resize-none"
                    placeholder="Tell us about your mission..."
                  />
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02]">
                  <Send size={18} />
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default JoinPartnershipPage;
