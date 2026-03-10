import React from "react";
import Layout from "../../components/Layout";
import { FileText, Code, Github, CheckCircle, ArrowLeft, ExternalLink, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const OpenSourceLicensePage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/legal" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Legal Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Open Source & Licensing
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            The MIT license and smart contract audit reports.
          </p>
        </div>

        <div className="p-8 rounded-3xl space-y-6 bg-[#1A3A2A] border border-[#2A4A35]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#E8C547]/10">
              <Code size={24} style={{ color: "#E8C547" }} />
            </div>
            <h2 className="text-2xl font-bold text-white">MIT License</h2>
          </div>
          <p style={{ color: "#D4CFC8" }} className="leading-relaxed font-mono text-xs">
            Copyright (c) 2026 Missai Investigation Platform<br/><br/>
            Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:<br/><br/>
            The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.<br/><br/>
            THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
          </p>
        </div>

        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ color: "#F5F0E8" }}>Smart Contract Audits</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "MISS Token Audit", firm: "CertiK", date: "Feb 2026", status: "Clean" },
                { title: "Escrow Contract Audit", firm: "OpenZeppelin", date: "Jan 2026", status: "Clean" }
              ].map(audit => (
                <div key={audit.title} className="p-6 rounded-2xl bg-[#0F1A14] border border-[#2A4A35] space-y-4">
                  <div className="flex justify-between items-start">
                    <Shield size={24} className="text-[#4ECDC4]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#4ECDC4] bg-[#4ECDC4]/10 px-2 py-1 rounded-full">{audit.status}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{audit.title}</h4>
                    <p className="text-xs text-[#D4CFC8]">{audit.firm} • {audit.date}</p>
                  </div>
                  <button className="flex items-center gap-2 text-xs font-bold text-[#E8C547]">
                    View Report <ExternalLink size={14} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="p-8 rounded-[40px] space-y-6 bg-[#1A3A2A]/50 border border-[#2A4A35]">
            <h3 className="text-2xl font-bold text-white">Digital Public Good</h3>
            <p style={{ color: "#D4CFC8" }} className="leading-relaxed">
              Missai is registered as a Digital Public Good. We follow the DPG Alliance standards for open source, open data, and privacy protection. Our certification ensures that the platform can be used by any nation or NGO without licensing fees.
            </p>
            <a href="https://github.com/missai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-[#E8C547]">
              View Our GitHub Organization <Github size={18} />
            </a>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default OpenSourceLicensePage;
