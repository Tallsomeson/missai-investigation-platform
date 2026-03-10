import React, { useState } from "react";
import ConfidenceBadge from "./ConfidenceBadge";
import OnChainBadge from "./OnChainBadge";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

interface Props {
  id: string;
  agent_name: string;
  lead_type: string;
  description: string;
  location?: string | null;
  confidence_score: number;
  status: string;
  source_url?: string | null;
  on_chain_hash?: string | null;
  created_at: string;
  onStatusChange?: (id: string, status: string) => void;
}

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  active: { bg: "rgba(78,205,196,0.1)", text: "#4ECDC4" },
  verifying: { bg: "rgba(232,197,71,0.1)", text: "#E8C547" },
  confirmed: { bg: "rgba(34,197,94,0.1)", text: "#22C55E" },
  dismissed: { bg: "rgba(107,114,128,0.1)", text: "#9CA3AF" },
};

const LeadCard: React.FC<Props> = ({
  id,
  agent_name,
  lead_type,
  description,
  location,
  confidence_score,
  status,
  source_url,
  on_chain_hash,
  created_at,
  onStatusChange,
}) => {
  const [expanded, setExpanded] = useState(false);
  const statusStyle = STATUS_COLORS[status] ?? STATUS_COLORS.active;
  const isHighConfidence = confidence_score >= 0.75;

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: "#1A3A2A",
        border: "1px solid #2A4A35",
        borderLeft: isHighConfidence ? "3px solid #E8C547" : "1px solid #2A4A35",
      }}
    >
      <div
        className="p-4 flex items-start justify-between gap-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}
            >
              {agent_name}
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: "rgba(255,255,255,0.05)", color: "#D4CFC8" }}
            >
              {lead_type.replace(/_/g, " ")}
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: statusStyle.bg, color: statusStyle.text }}
            >
              {status}
            </span>
          </div>
          <p className="text-sm line-clamp-2" style={{ color: "#F5F0E8" }}>
            {description}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <ConfidenceBadge score={confidence_score} />
          {expanded ? <ChevronUp size={16} style={{ color: "#D4CFC8" }} /> : <ChevronDown size={16} style={{ color: "#D4CFC8" }} />}
        </div>
      </div>

      {expanded && (
        <div
          className="px-4 pb-4 space-y-3"
          style={{ borderTop: "1px solid #2A4A35" }}
        >
          <div className="pt-3 space-y-2">
            {location && (
              <p className="text-xs" style={{ color: "#D4CFC8" }}>
                <span style={{ color: "#4ECDC4" }}>Location:</span> {location}
              </p>
            )}
            <p className="text-xs" style={{ color: "#D4CFC8" }}>
              <span style={{ color: "#4ECDC4" }}>Reported:</span>{" "}
              {new Date(created_at).toLocaleString()}
            </p>
            {on_chain_hash && <OnChainBadge />}
            {source_url && (
              <a
                href={source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs"
                style={{ color: "#4ECDC4" }}
              >
                Source <ExternalLink size={10} />
              </a>
            )}
          </div>
          {onStatusChange && (
            <div className="flex gap-2 flex-wrap">
              {["active", "verifying", "confirmed", "dismissed"].map((s) => (
                <button
                  key={s}
                  onClick={() => onStatusChange(id, s)}
                  className="px-3 py-1 rounded-lg text-xs transition-all"
                  style={{
                    background: s === status ? "#2A4A35" : "transparent",
                    color: s === status ? "#E8C547" : "#D4CFC8",
                    border: "1px solid #2A4A35",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LeadCard;
