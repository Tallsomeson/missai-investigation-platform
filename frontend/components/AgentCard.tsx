import React from "react";
import AgentStatusIndicator from "./AgentStatusIndicator";
import ConfidenceBadge from "./ConfidenceBadge";
import {
  Eye,
  Globe,
  Brain,
  Network,
  Shield,
  Languages,
  MapPin,
  type LucideProps,
} from "lucide-react";

const AGENT_ICONS: Record<string, React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>> = {
  Tracker: MapPin,
  Vision: Eye,
  Linguist: Languages,
  "Web Crawler": Globe,
  "Pattern Recognition": Brain,
  Intelligence: Network,
  Verification: Shield,
};

interface Props {
  agentName: string;
  status: "active" | "finding" | "idle";
  latestActivity?: string;
  confidence?: number;
}

const AgentCard: React.FC<Props> = ({ agentName, status, latestActivity, confidence }) => {
  const Icon = AGENT_ICONS[agentName] ?? Brain;

  return (
    <div
      className="rounded-xl p-4 min-w-[200px] flex flex-col gap-3"
      style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "#0F1A14" }}
          >
            <Icon size={16} style={{ color: "#4ECDC4" }} />
          </div>
          <span className="text-sm font-medium" style={{ color: "#F5F0E8" }}>
            {agentName}
          </span>
        </div>
        <AgentStatusIndicator status={status} />
      </div>
      {latestActivity && (
        <p className="text-xs line-clamp-2" style={{ color: "#D4CFC8" }}>
          {latestActivity}
        </p>
      )}
      {confidence !== undefined && (
        <ConfidenceBadge score={confidence} size="sm" />
      )}
    </div>
  );
};

export default AgentCard;
