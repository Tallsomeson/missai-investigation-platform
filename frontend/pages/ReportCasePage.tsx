import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import { Loader2, CheckCircle, ArrowRight } from "lucide-react";

const AGENT_NAMES = ["Tracker", "Vision", "Linguist", "Web Crawler", "Pattern Recognition", "Intelligence", "Verification"];

const ReportCasePage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [activeAgent, setActiveAgent] = useState(0);
  const [caseData, setCaseData] = useState({
    first_name: "",
    age: "",
    gender: "",
    last_seen_location: "",
    last_seen_date: new Date().toISOString().split("T")[0],
  });

  const handleCreateCase = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await backend.cases.create({
        ...caseData,
        userId: user.id,
        status: "active",
        isPublic: true,
      } as any);
      setStep(2);
      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        setActiveAgent(idx);
        if (idx >= AGENT_NAMES.length) {
          clearInterval(interval);
          setTimeout(() => navigate("/app/dashboard"), 1500);
        }
      }, 400);
    } catch (err) {
      console.error(err);
      toast({ title: "Failed to create case", description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto py-10 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            {step === 1 ? "Report a Missing Person" : "Activating Investigation Team..."}
          </h1>
          <p style={{ color: "#D4CFC8" }}>
            {step === 1 ? "Provide as much detail as possible to help our agents start the search." : "Initializing the 7-agent AI pipeline for your case."}
          </p>
        </div>

        <div className="rounded-3xl p-8" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>First Name *</label>
                  <input
                    type="text"
                    value={caseData.first_name}
                    onChange={(e) => setCaseData({ ...caseData, first_name: e.target.value })}
                    placeholder="e.g. Maria"
                    className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                    style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>Age</label>
                  <input
                    type="number"
                    value={caseData.age}
                    onChange={(e) => setCaseData({ ...caseData, age: e.target.value })}
                    placeholder="e.g. 14"
                    className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                    style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>Last Seen Location *</label>
                  <input
                    type="text"
                    value={caseData.last_seen_location}
                    onChange={(e) => setCaseData({ ...caseData, last_seen_location: e.target.value })}
                    placeholder="City, Country"
                    className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                    style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>Last Seen Date *</label>
                  <input
                    type="date"
                    value={caseData.last_seen_date}
                    onChange={(e) => setCaseData({ ...caseData, last_seen_date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                    style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>Gender</label>
                <select
                  value={caseData.gender}
                  onChange={(e) => setCaseData({ ...caseData, gender: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                  style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                >
                  <option value="">Prefer not to say</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <Link to="/app/dashboard" className="flex-1 py-4 rounded-xl text-center font-bold text-sm" style={{ border: "1px solid #2A4A35", color: "#D4CFC8" }}>
                  Cancel
                </Link>
                <button
                  onClick={handleCreateCase}
                  disabled={loading || !caseData.first_name || !caseData.last_seen_location}
                  className="flex-1 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                  style={{ background: "#E8C547", color: "#0F1A14" }}
                >
                  {loading && <Loader2 size={16} className="animate-spin" />}
                  Activate Agents
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                {AGENT_NAMES.map((agent, i) => (
                  <div
                    key={agent}
                    className="flex items-center gap-3 p-4 rounded-xl"
                    style={{
                      background: i < activeAgent ? "rgba(78,205,196,0.1)" : "#0F1A14",
                      border: `1px solid ${i < activeAgent ? "#4ECDC4" : "#2A4A35"}`,
                    }}
                  >
                    {i < activeAgent ? (
                      <CheckCircle size={20} style={{ color: "#4ECDC4" }} />
                    ) : (
                      <Loader2 size={20} className={i === activeAgent ? "animate-spin" : ""} style={{ color: "#2A4A35" }} />
                    )}
                    <span className="font-bold" style={{ color: i < activeAgent ? "#4ECDC4" : "#D4CFC8" }}>
                      {agent} Agent
                    </span>
                    {i < activeAgent && (
                      <span className="ml-auto text-xs uppercase tracking-widest font-bold" style={{ color: "#4ECDC4" }}>Active</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default ReportCasePage;
