import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import AgentCard from "../components/AgentCard";
import OnChainBadge from "../components/OnChainBadge";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { MapPin, Calendar, Loader2, Plus, Link2 } from "lucide-react";

const AGENT_NAMES = ["Tracker", "Vision", "Linguist", "Web Crawler", "Pattern Recognition", "Intelligence", "Verification"];

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [cases, setCases] = useState<any[]>([]);
  const [activities, setActivities] = useState<Record<string, any[]>>({});
  const [leads, setLeads] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const casesRes = await backend.cases.list({ userId: user.id } as any);
        setCases(casesRes.cases);
        if (casesRes.cases.length > 0) {
          const caseId = casesRes.cases[0].id;
          const [actRes, leadsRes, eventsRes] = await Promise.all([
            backend.agents.activity({ caseId } as any),
            backend.leads.list({ caseId } as any),
            backend.blockchain.events({ caseId } as any),
          ]);
          setActivities({ [caseId]: actRes.activities });
          setLeads(leadsRes.leads.slice(0, 4));
          setEvents(eventsRes.events.slice(0, 5));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const activeCase = cases[0];
  const caseActivities = activeCase ? activities[activeCase.id] ?? [] : [];

  const getAgentStatus = (agentName: string): "active" | "finding" | "idle" => {
    const recent = caseActivities.find((a) => a.agent_name === agentName);
    if (!recent) return "idle";
    if (recent.confidence_score && recent.confidence_score > 0.7) return "finding";
    return "active";
  };

  const getAgentActivity = (agentName: string) =>
    caseActivities.find((a) => a.agent_name === agentName);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-6xl">
        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-3xl font-bold"
              style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
            >
              Dashboard
            </h1>
            <p style={{ color: "#D4CFC8" }}>Welcome back, {user?.name}</p>
          </div>
          <Link
            to="/app/report-case"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            <Plus size={16} />
            New Case
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin" style={{ color: "#E8C547" }} />
          </div>
        ) : cases.length === 0 ? (
          <div
            className="rounded-2xl p-12 text-center space-y-4"
            style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
          >
            <p className="text-xl" style={{ color: "#F5F0E8" }}>No cases yet</p>
            <p style={{ color: "#D4CFC8" }}>Report a missing person to activate the AI investigation pipeline.</p>
            <Link
              to="/app/report-case"
              className="inline-block px-6 py-3 rounded-xl font-semibold text-sm"
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              Report Missing Person
            </Link>
          </div>
        ) : (
          <>
            {activeCase && (
              <div
                className="rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start md:items-center"
                style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold shrink-0"
                  style={{ background: "#0F1A14", color: "#E8C547" }}
                >
                  {activeCase.first_name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-xl font-bold" style={{ color: "#F5F0E8" }}>
                      {activeCase.first_name}{activeCase.age ? `, ${activeCase.age}` : ""}
                    </h2>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444" }}
                    >
                      {activeCase.status}
                    </span>
                    {activeCase.on_chain_hash && <OnChainBadge />}
                  </div>
                  <div className="flex items-center gap-4 mt-2 flex-wrap">
                    <span className="flex items-center gap-1 text-sm" style={{ color: "#D4CFC8" }}>
                      <MapPin size={12} style={{ color: "#4ECDC4" }} />
                      {activeCase.last_seen_location}
                    </span>
                    <span className="flex items-center gap-1 text-sm" style={{ color: "#D4CFC8" }}>
                      <Calendar size={12} style={{ color: "#4ECDC4" }} />
                      {activeCase.days_missing ?? 0} days missing
                    </span>
                  </div>
                </div>
                <Link
                  to="/app/investigation"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shrink-0"
                  style={{ background: "#E8C547", color: "#0F1A14" }}
                >
                  View Investigation
                </Link>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold" style={{ color: "#F5F0E8" }}>Agent Activity</h2>
                <Link to="/app/investigation/agents" className="text-sm" style={{ color: "#4ECDC4" }}>
                  View all →
                </Link>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {AGENT_NAMES.map((name) => (
                  <AgentCard
                    key={name}
                    agentName={name}
                    status={getAgentStatus(name)}
                    latestActivity={getAgentActivity(name)?.description}
                    confidence={getAgentActivity(name)?.confidence_score}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl p-5 space-y-3" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold" style={{ color: "#F5F0E8" }}>Latest Leads</h3>
                  <Link to="/app/investigation/leads" className="text-xs" style={{ color: "#4ECDC4" }}>View all →</Link>
                </div>
                {leads.length === 0 ? (
                  <p className="text-sm" style={{ color: "#D4CFC8" }}>No leads yet — agents are scanning.</p>
                ) : (
                  leads.map((lead) => (
                    <div key={lead.id} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "#0F1A14" }}>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate" style={{ color: "#F5F0E8" }}>{lead.description}</p>
                        <p className="text-xs mt-1" style={{ color: "#9E9A96" }}>{lead.agent_name} · {lead.lead_type}</p>
                      </div>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full shrink-0"
                        style={{
                          background: lead.confidence_score >= 0.75 ? "rgba(78,205,196,0.15)" : lead.confidence_score >= 0.5 ? "rgba(232,197,71,0.15)" : "rgba(110,106,102,0.15)",
                          color: lead.confidence_score >= 0.75 ? "#4ECDC4" : lead.confidence_score >= 0.5 ? "#E8C547" : "#9E9A96",
                        }}
                      >
                        {Math.round((lead.confidence_score ?? 0) * 100)}%
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="rounded-2xl p-5 space-y-3" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold" style={{ color: "#F5F0E8" }}>On-Chain Events</h3>
                  <Link to="/app/investigation/blockchain" className="text-xs" style={{ color: "#4ECDC4" }}>View all →</Link>
                </div>
                {events.length === 0 ? (
                  <p className="text-sm" style={{ color: "#D4CFC8" }}>No on-chain events yet.</p>
                ) : (
                  events.map((evt) => (
                    <div key={evt.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "#0F1A14" }}>
                      <Link2 size={14} style={{ color: "#4ECDC4", flexShrink: 0 }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate" style={{ color: "#F5F0E8" }}>{evt.description}</p>
                        <p className="text-xs mt-0.5" style={{ color: "#9E9A96" }}>{evt.event_type}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
};

export default DashboardPage;
