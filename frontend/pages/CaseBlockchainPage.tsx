import React, { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout";
import BlockchainTimeline from "../components/BlockchainTimeline";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, Download, ExternalLink, Link2 } from "lucide-react";

const CaseBlockchainPage: React.FC = () => {
  const { user } = useAuth();
  const [caseData, setCaseData] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      try {
        const casesRes = await backend.cases.list({ userId: user.id } as any);
        if (casesRes.cases.length > 0) {
          const c = casesRes.cases[0];
          setCaseData(c);
          const evRes = await backend.blockchain.events({ caseId: c.id } as any);
          setEvents(evRes.events);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const downloadAuditReport = () => {
    if (!events.length) return;
    const lines = [
      "MISSAI ON-CHAIN AUDIT REPORT",
      "================================",
      `Case ID: ${caseData?.id ?? "N/A"}`,
      `Case: ${caseData?.first_name ?? "N/A"}`,
      `Generated: ${new Date().toISOString()}`,
      "",
      "ON-CHAIN EVENTS:",
      ...events.map((e) =>
        `[${new Date(e.created_at).toISOString()}] ${e.event_type}: ${e.description} | TX: ${e.tx_hash ?? "N/A"}`
      ),
    ].join("\n");
    const blob = new Blob([lines], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `missai-audit-${caseData?.id?.slice(0, 8) ?? "report"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 size={32} className="animate-spin" style={{ color: "#E8C547" }} />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              On-Chain Case Record
            </h1>
            <p style={{ color: "#D4CFC8" }}>Immutable blockchain record of this investigation</p>
          </div>
          <button
            onClick={downloadAuditReport}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{ border: "1px solid #4ECDC4", color: "#4ECDC4", background: "transparent" }}
          >
            <Download size={14} /> Download Audit Report
          </button>
        </div>

        {caseData?.on_chain_hash && (
          <div className="rounded-2xl p-5 space-y-3" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="flex items-center gap-2">
              <Link2 size={16} style={{ color: "#4ECDC4" }} />
              <span className="text-sm font-semibold" style={{ color: "#F5F0E8" }}>Case Creation Hash</span>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <code className="text-xs px-3 py-2 rounded-lg font-mono flex-1" style={{ background: "#0F1A14", color: "#4ECDC4" }}>
                {caseData.on_chain_hash}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(caseData.on_chain_hash)}
                className="text-xs px-3 py-2 rounded-lg"
                style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}
              >
                Copy
              </button>
            </div>
            <a
              href={`https://polygonscan.com/tx/${caseData.on_chain_hash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs"
              style={{ color: "#4ECDC4" }}
            >
              <ExternalLink size={12} /> View on Polygon Explorer
            </a>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold" style={{ color: "#F5F0E8" }}>Event Timeline</span>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}>
              {events.length} events
            </span>
          </div>

          {events.length === 0 ? (
            <div className="rounded-2xl p-12 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
              <p style={{ color: "#D4CFC8" }}>No on-chain events yet. Case creation event will appear shortly.</p>
            </div>
          ) : (
            <BlockchainTimeline events={events} />
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default CaseBlockchainPage;
