import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import { Loader2, Users, Heart, Building2, CheckCircle, Zap } from "lucide-react";

type Role = "family" | "contributor" | "organization";
type Step = 1 | 2 | 3 | 4 | 5;

const ROLES = [
  { id: "family" as Role, icon: Heart, label: "Family Member", desc: "Report a missing loved one. Free forever." },
  { id: "contributor" as Role, icon: Users, label: "Community Contributor", desc: "Report sightings and earn MISS tokens." },
  { id: "organization" as Role, icon: Building2, label: "Organization / NGO", desc: "Manage multiple cases with advanced tools." },
];

const AGENT_NAMES = ["Tracker", "Vision", "Linguist", "Web Crawler", "Pattern Recognition", "Intelligence", "Verification"];

const SignUpPage: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/app/dashboard");
    }
  }, [isAuthenticated, navigate]);

  const { toast } = useToast();
  const [step, setStep] = useState<Step>(1);
  const [role, setRole] = useState<Role>("family");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [activeAgent, setActiveAgent] = useState(0);
  const [caseData, setCaseData] = useState({
    first_name: "",
    age: "",
    gender: "",
    last_seen_location: "",
    last_seen_date: new Date().toISOString().split("T")[0],
  });

  const handleRegister = async () => {
    setLoading(true);
    try {
      const res = await backend.users.register({ email, name, role });
      login({
        id: res.user.id,
        email: res.user.email,
        name: res.user.name,
        role: res.user.role,
        plan_type: res.user.plan_type,
        wallet_address: res.user.wallet_address,
        country: res.user.country,
        language: res.user.language ?? "en",
        created_at: res.user.created_at,
      });
      setWalletAddress(res.user.wallet_address ?? "0x" + Math.random().toString(16).slice(2, 42));
      setStep(4);
    } catch (err) {
      console.error(err);
      toast({ title: "Registration failed", description: "Please try a different email.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    setStep(5);
    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      setActiveAgent(idx);
      if (idx >= AGENT_NAMES.length) {
        clearInterval(interval);
        setTimeout(() => navigate("/app/dashboard"), 1500);
      }
    }, 500);
  };

  const progressPct = ((step - 1) / 4) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: "#0F1A14" }}>
      <div className="w-full max-w-lg space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4"
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              M
            </div>
          </Link>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            {step === 5 ? "Activating Agents..." : "Create your account"}
          </h1>
          <p style={{ color: "#D4CFC8" }}>Step {step} of 5</p>
          <div className="h-1.5 rounded-full w-full" style={{ background: "#1A3A2A" }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%`, background: "#E8C547" }}
            />
          </div>
        </div>

        <div className="rounded-2xl p-8" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          {/* Step 1: Role */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-semibold text-lg" style={{ color: "#F5F0E8" }}>Who are you?</h2>
              {ROLES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className="w-full flex items-start gap-4 p-4 rounded-xl text-left transition-all"
                  style={{
                    background: role === r.id ? "#0F1A14" : "transparent",
                    border: role === r.id ? "2px solid #E8C547" : "1px solid #2A4A35",
                  }}
                >
                  <r.icon size={20} style={{ color: "#E8C547", marginTop: 2 }} />
                  <div>
                    <div className="font-medium" style={{ color: "#F5F0E8" }}>{r.label}</div>
                    <div className="text-sm" style={{ color: "#D4CFC8" }}>{r.desc}</div>
                  </div>
                </button>
              ))}
              <button
                onClick={() => setStep(role === "family" ? 2 : 3)}
                className="w-full py-3 rounded-xl font-semibold text-sm mt-2 transition-all"
                style={{ background: "#E8C547", color: "#0F1A14" }}
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 2: Case details (family only) */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-semibold text-lg" style={{ color: "#F5F0E8" }}>Tell us about the missing person</h2>
              {[
                { label: "First Name *", key: "first_name", type: "text", placeholder: "e.g. Maria" },
                { label: "Age", key: "age", type: "number", placeholder: "e.g. 14" },
                { label: "Last Seen Location *", key: "last_seen_location", type: "text", placeholder: "City, Country" },
                { label: "Last Seen Date *", key: "last_seen_date", type: "date", placeholder: "" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>{f.label}</label>
                  <input
                    type={f.type}
                    value={(caseData as any)[f.key]}
                    onChange={(e) => setCaseData({ ...caseData, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                    style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                  />
                </div>
              ))}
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
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl text-sm" style={{ border: "1px solid #2A4A35", color: "#D4CFC8" }}>Back</button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!caseData.first_name || !caseData.last_seen_location}
                  className="flex-1 py-3 rounded-xl font-semibold text-sm transition-all"
                  style={{ background: "#E8C547", color: "#0F1A14" }}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Account creation */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-semibold text-lg" style={{ color: "#F5F0E8" }}>Create your account</h2>
              {[
                { label: "Full Name *", value: name, setter: setName, type: "text", ph: "Your name" },
                { label: "Email Address *", value: email, setter: setEmail, type: "email", ph: "you@example.com" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>{f.label}</label>
                  <input
                    type={f.type}
                    value={f.value}
                    onChange={(e) => f.setter(e.target.value)}
                    placeholder={f.ph}
                    className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                    style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(role === "family" ? 2 : 1)} className="flex-1 py-3 rounded-xl text-sm" style={{ border: "1px solid #2A4A35", color: "#D4CFC8" }}>Back</button>
                <button
                  onClick={handleRegister}
                  disabled={loading || !name || !email}
                  className="flex-1 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
                  style={{ background: "#E8C547", color: "#0F1A14" }}
                >
                  {loading && <Loader2 size={16} className="animate-spin" />}
                  Create Account
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Wallet setup */}
          {step === 4 && (
            <div className="space-y-5">
              <h2 className="font-semibold text-lg" style={{ color: "#F5F0E8" }}>Your blockchain wallet</h2>
              <p className="text-sm" style={{ color: "#D4CFC8" }}>
                A wallet has been generated for you to receive MISS tokens and interact with the on-chain features.
              </p>
              <div
                className="p-4 rounded-xl font-mono text-sm break-all"
                style={{ background: "#0F1A14", border: "1px solid #4ECDC4", color: "#4ECDC4" }}
              >
                {walletAddress}
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: "#D4CFC8" }}>
                <CheckCircle size={14} style={{ color: "#4ECDC4" }} />
                Wallet address saved to your profile
              </div>
              <button
                onClick={handleFinish}
                className="w-full py-3 rounded-xl font-semibold text-sm transition-all"
                style={{ background: "#E8C547", color: "#0F1A14" }}
              >
                Initialize AI Agents
              </button>
            </div>
          )}

          {/* Step 5: Agent initialization animation */}
          {step === 5 && (
            <div className="space-y-4">
              <p className="text-center text-sm" style={{ color: "#D4CFC8" }}>Deploying your investigation team...</p>
              <div className="space-y-2">
                {AGENT_NAMES.map((agent, i) => (
                  <div
                    key={agent}
                    className="flex items-center gap-3 p-3 rounded-lg"
                    style={{
                      background: i < activeAgent ? "rgba(78,205,196,0.1)" : "#0F1A14",
                      border: `1px solid ${i < activeAgent ? "#4ECDC4" : "#2A4A35"}`,
                    }}
                  >
                    {i < activeAgent ? (
                      <CheckCircle size={16} style={{ color: "#4ECDC4" }} />
                    ) : (
                      <Loader2 size={16} className={i === activeAgent ? "animate-spin" : ""} style={{ color: "#2A4A35" }} />
                    )}
                    <span className="text-sm" style={{ color: i < activeAgent ? "#4ECDC4" : "#D4CFC8" }}>
                      {agent} Agent
                    </span>
                    {i < activeAgent && (
                      <span className="ml-auto text-xs" style={{ color: "#4ECDC4" }}>Active</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {step === 1 && (
          <p className="text-center text-sm" style={{ color: "#D4CFC8" }}>
            Already have an account?{" "}
            <Link to="/auth/signin" style={{ color: "#E8C547" }}>Sign in</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default SignUpPage;
