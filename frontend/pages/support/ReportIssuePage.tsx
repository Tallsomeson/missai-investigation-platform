import React, { useState } from "react";
import Layout from "../../components/Layout";
import { AlertCircle, CheckCircle, Clock, Shield, Terminal, Send, Activity } from "lucide-react";

const ReportIssuePage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const systemStatus = [
    { name: "Tracker AI Agent", status: "Operational", color: "text-green-400" },
    { name: "Vision AI Agent", status: "Operational", color: "text-green-400" },
    { name: "Blockchain Node (Polygon)", status: "Operational", color: "text-green-400" },
    { name: "API Gateway", status: "Degraded Performance", color: "text-yellow-400" },
    { name: "Linguist AI Agent", status: "Operational", color: "text-green-400" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <div className="bg-[#0F1A14] min-h-screen pt-24 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-2">
              <h1 className="text-4xl md:text-5xl font-serif text-white mb-6">Report an Issue</h1>
              <p className="text-gray-400 text-lg mb-10 max-w-2xl">
                Encountered a bug or technical glitch? Let us know. Your reports help us maintain 
                the reliability of the platform for those who need it most.
              </p>

              {submitted ? (
                <div className="bg-[#1A2620] border border-[#4ECDC4]/20 rounded-3xl p-12 text-center">
                  <div className="w-20 h-20 bg-[#4ECDC4]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-[#4ECDC4]" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-4">Report Submitted Successfully</h2>
                  <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    Thank you for helping us improve. Our technical team has been notified and will 
                    investigate the issue. You'll receive updates via email.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-[#4ECDC4] font-bold hover:underline"
                  >
                    Submit another report
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-400 text-sm font-bold mb-2 ml-1">Issue Category</label>
                      <select className="w-full bg-[#1A2620] border border-white/10 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[#4ECDC4] transition-all appearance-none">
                        <option>Bug Report</option>
                        <option>Feature Request</option>
                        <option>UI/UX Feedback</option>
                        <option>Account Access Issue</option>
                        <option>Blockchain/Transaction Issue</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm font-bold mb-2 ml-1">Severity</label>
                      <select className="w-full bg-[#1A2620] border border-white/10 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[#4ECDC4] transition-all appearance-none">
                        <option>Low (Cosmetic/Minor)</option>
                        <option>Medium (Functional but workaround exists)</option>
                        <option>High (Core feature broken)</option>
                        <option>Critical (System unavailable)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm font-bold mb-2 ml-1">Issue Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Vision agent fails to process JPG images" 
                      required
                      className="w-full bg-[#1A2620] border border-white/10 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[#4ECDC4] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm font-bold mb-2 ml-1">Detailed Description</label>
                    <textarea 
                      rows={6}
                      placeholder="Please describe what happened, what you expected to happen, and steps to reproduce the issue..."
                      required
                      className="w-full bg-[#1A2620] border border-white/10 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[#4ECDC4] transition-all resize-none"
                    ></textarea>
                  </div>

                  <div className="bg-[#1A2620] border border-dashed border-white/10 rounded-xl p-8 text-center hover:border-[#4ECDC4]/50 transition-all cursor-pointer">
                    <Shield className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">
                      Drag and drop screenshots or logs here, or <span className="text-[#4ECDC4]">browse files</span>
                    </p>
                    <p className="text-gray-600 text-xs mt-2">Max file size: 10MB (PNG, JPG, LOG, TXT)</p>
                  </div>

                  <button 
                    type="submit"
                    className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#4ECDC4] hover:bg-[#3dbbb2] text-[#0F1A14] px-10 py-4 rounded-full font-bold transition-all shadow-lg shadow-[#4ECDC4]/10"
                  >
                    <Send className="w-5 h-5" />
                    Submit Technical Report
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Status & Info */}
            <div className="lg:col-span-1">
              <div className="space-y-8 sticky top-28">
                {/* System Status */}
                <div className="bg-[#1A2620] rounded-3xl p-8 border border-white/5">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white font-bold flex items-center gap-2">
                      <Activity className="w-5 h-5 text-[#4ECDC4]" />
                      System Status
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                      <span className="text-xs text-green-400 font-bold uppercase">Live</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {systemStatus.map((sys, idx) => (
                      <div key={idx} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                        <span className="text-gray-400 text-sm">{sys.name}</span>
                        <span className={`text-xs font-bold ${sys.color}`}>{sys.status}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-6 py-2 text-xs text-gray-500 hover:text-white transition-colors border border-white/10 rounded-lg">
                    View Detailed Incident History
                  </button>
                </div>

                {/* Helpful Links */}
                <div className="bg-[#1A2620] rounded-3xl p-8 border border-white/5">
                  <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-[#4ECDC4]" />
                    Developer Resources
                  </h3>
                  <div className="space-y-4">
                    <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white transition-all group">
                      <div className="p-2 rounded-lg bg-[#0F1A14] group-hover:bg-[#4ECDC4]/10 transition-all">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-sm">API Documentation</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white transition-all group">
                      <div className="p-2 rounded-lg bg-[#0F1A14] group-hover:bg-[#4ECDC4]/10 transition-all">
                        <Shield className="w-4 h-4" />
                      </div>
                      <span className="text-sm">Security Policy</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white transition-all group">
                      <div className="p-2 rounded-lg bg-[#0F1A14] group-hover:bg-[#4ECDC4]/10 transition-all">
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <span className="text-sm">Known Issues Tracker</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ReportIssuePage;
