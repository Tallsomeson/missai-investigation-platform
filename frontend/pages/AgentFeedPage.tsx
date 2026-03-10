import React, { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout";
import ConfidenceBadge from "../components/ConfidenceBadge";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, RefreshCw, Link2 } from "lucide-react";

const AGENT_NAMES = ["All", "Tracker", "Vision", "Linguist", "Web Crawler", "Pattern Recognition", "Intelligence", "Verification"];

const AGENT_ICONS: Record<string, string> = {
  Tracker: "🎯",
  Vision: "👁",
  Linguist: "🌍",
  "Web Crawler": "🕷",
  "Pattern Recognition": "🔮",
  Intelligence: "🧠",
  Verification: "✅",
};

const AgentFeedPage: React.FC = () => {
  const { user } = useAuth();
  const [caseId, setCaseId] = useState<string | null>(null);
  const [activities, setActivities] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [activeAgent, setActiveAgent] = useState("All");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!user) return;
    const loadCase = async () => {
      try {
        const casesRes = await backend.cases.list({ userId: user.id } as any);
        if (casesRes.cases.length > 0) {
          setCaseId(casesRes.cases[0].id);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadCase();
  }, [user]);

  const fetchActivities = async (cId: string) => {
    try {
      const res = await backend.agents.activity({ caseId: cId } as any);
      setActivities(res.activities);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!caseId) return;
    setLoading(true);
    fetchActivities(caseId).finally(() => setLoading(false));
    const interval = setInterval(() => fetchActivities(caseId), 10000);
    return () => clearInterval(interval);
  }, [caseId]);

  useEffect(() => {
    if (activeAgent === "All") {
      setFiltered(activities);
    } else {
      setFiltered(activities.filter((a) => a.agent_name === activeAgent));
    }
  }, [activities, activeAgent]);

  const handleRefresh = async () => {
    if (!caseId) return;
    setRefreshing(true);
    await fetchActivities(caseId);
    setRefreshing(false);
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              Agent Activity Feed
            </h1>
            <p style={{ color: "#D4CFC8" }}>Real-time 7-agent investigation updates</p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{ border: "1px solid #4ECDC4", color: "#4ECDC4", background: "transparent" }}
          >
            <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="flex gap-2 flex-wrap">
          {AGENT_NAMES.map((name) => (
            <button
              key={name}
              onClick={() => setActiveAgent(name)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: activeAgent === name ? "#4ECDC4" : "rgba(78,205,196,0.1)",
                color: activeAgent === name ? "#0F1A14" : "#4ECDC4",
                border: "1px solid rgba(78,205,196,0.3)",
              }}
            >
              {name !== "All" ? AGENT_ICONS[name] : ""} {name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin" style={{ color: "#E8C547" }} />
          </div>
        ) : !caseId ? (
          <div className="rounded-2xl p-12 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <p style={{ color: "#D4CFC8" }}>No active case found. Report a missing person to activate agents.</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl p-12 text-center space-y-3" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center" style={{ background: "rgba(78,205,196,0.1)" }}>
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#4ECDC4" }} />
            </div>
            <p style={{ color: "#F5F0E8" }}>No activity yet — agents are initializing.</p>
            <p className="text-sm" style={{ color: "#D4CFC8" }}>This usually takes under 2 minutes.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((act) => (
              <div
                key={act.id}
                className="rounded-2xl p-4 flex gap-4"
                style={{
                  background: "#1A3A2A",
                  border: "1px solid #2A4A35",
                  borderLeft: act.confidence_score >= 0.75 ? "3px solid #E8C547" : "3px solid #2A4A35",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                  style={{ background: "#0F1A14" }}
                >
                  {AGENT_ICONS[act.agent_name] ?? "🤖"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold" style={{ color: "#F5F0E8" }}>{act.agent_name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}>
                      {act.activity_type}
                    </span>
                    {act.confidence_score > 0 && <ConfidenceBadge score={act.confidence_score} />}
                    <Link2 size={12} style={{ color: "#4ECDC4" }} />
                  </div>
                  <p className="text-sm mt-1" style={{ color: "#D4CFC8" }}>{act.description}</p>
                  <p className="text-xs mt-1" style={{ color: "#6E6A66" }}>
                    {new Date(act.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default AgentFeedPage;
