import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import OnChainBadge from "../components/OnChainBadge";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { MapPin, Calendar, User, Clock, ExternalLink, Loader2 } from "lucide-react";

const InvestigationPage: React.FC = () => {
  const { user } = useAuth();
  const [caseData, setCaseData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchCase = async () => {
      setLoading(true);
      try {
        const casesRes = await backend.cases.list({ userId: user.id } as any);
        if (casesRes.cases.length > 0) {
          const c = casesRes.cases[0];
          const detailed = await backend.cases.get({ id: c.id } as any);
          setCaseData(detailed);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCase();
  }, [user]);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 size={32} className="animate-spin" style={{ color: "#E8C547" }} />
        </div>
      </AppLayout>
    );
  }

  if (!caseData) {
    return (
      <AppLayout>
        <div className="rounded-2xl p-12 text-center space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <p className="text-xl" style={{ color: "#F5F0E8" }}>No active investigation</p>
          <p style={{ color: "#D4CFC8" }}>Start by reporting a missing person.</p>
          <Link to="/app/report-case" className="inline-block px-6 py-3 rounded-xl font-semibold text-sm" style={{ background: "#E8C547", color: "#0F1A14" }}>
            Report Missing Person
          </Link>
        </div>
      </AppLayout>
    );
  }

  const c = caseData.case ?? caseData;
  const daysMissing = c.days_missing ?? 0;

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Investigation Overview
          </h1>
          <p style={{ color: "#D4CFC8" }}>Case #{c.id?.slice(0, 8)}</p>
        </div>

        <div className="rounded-2xl p-6 space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
                {c.first_name}{c.age ? `, ${c.age}` : ""}
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(239,68,68,0.15)", color: "#EF4444" }}>
                  {c.status?.toUpperCase()}
                </span>
                {c.on_chain_hash && <OnChainBadge />}
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold" style={{ color: "#E8C547" }}>{daysMissing}</p>
              <p className="text-sm" style={{ color: "#D4CFC8" }}>days missing</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-2">
              <MapPin size={16} style={{ color: "#4ECDC4" }} />
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Last Seen Location</p>
                <p className="text-sm" style={{ color: "#F5F0E8" }}>{c.last_seen_location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} style={{ color: "#4ECDC4" }} />
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Last Seen Date</p>
                <p className="text-sm" style={{ color: "#F5F0E8" }}>{new Date(c.last_seen_date).toLocaleDateString()}</p>
              </div>
            </div>
            {c.gender && (
              <div className="flex items-center gap-2">
                <User size={16} style={{ color: "#4ECDC4" }} />
                <div>
                  <p className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Gender</p>
                  <p className="text-sm" style={{ color: "#F5F0E8" }}>{c.gender}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Clock size={16} style={{ color: "#4ECDC4" }} />
              <div>
                <p className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Case Opened</p>
                <p className="text-sm" style={{ color: "#F5F0E8" }}>{new Date(c.created_at).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {c.description && (
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider mb-2" style={{ color: "#9E9A96" }}>Description</p>
              <p className="text-sm" style={{ color: "#D4CFC8" }}>{c.description}</p>
            </div>
          )}

          {c.on_chain_hash && (
            <div className="pt-4 mt-4" style={{ borderTop: "1px solid #2A4A35" }}>
              <p className="text-xs uppercase tracking-wider mb-2" style={{ color: "#9E9A96" }}>On-Chain Record</p>
              <div className="flex items-center gap-3 flex-wrap">
                <code className="text-xs px-3 py-1.5 rounded-lg font-mono" style={{ background: "#0F1A14", color: "#4ECDC4" }}>
                  {c.on_chain_hash.slice(0, 20)}...{c.on_chain_hash.slice(-8)}
                </code>
                <a
                  href={`https://polygonscan.com/tx/${c.on_chain_hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs"
                  style={{ color: "#4ECDC4" }}
                >
                  <ExternalLink size={12} /> View on Explorer
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Leads", value: caseData.leads_count ?? 0, href: "/app/investigation/leads" },
            { label: "Community Sightings", value: caseData.sightings_count ?? 0, href: "/app/contribute/cases" },
            { label: "AI Agents", value: "7 Active", href: "/app/investigation/agents" },
            { label: "On-Chain Events", value: "View", href: "/app/investigation/blockchain" },
          ].map((stat) => (
            <Link
              key={stat.label}
              to={stat.href}
              className="rounded-2xl p-4 text-center hover:border-[#4ECDC4] transition-colors"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <p className="text-2xl font-bold" style={{ color: "#E8C547" }}>{stat.value}</p>
              <p className="text-xs mt-1" style={{ color: "#D4CFC8" }}>{stat.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default InvestigationPage;
