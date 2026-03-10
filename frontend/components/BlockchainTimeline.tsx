import React from "react";
import { Link2, Coins, Shield, Eye } from "lucide-react";

interface OnChainEvent {
  id: number;
  case_id?: string | null;
  event_type: string;
  description: string;
  tx_hash?: string | null;
  block_number?: number | null;
  amount_usdc?: number | null;
  created_at: string;
}

interface Props {
  events: OnChainEvent[];
}

import type { LucideProps } from "lucide-react";

const EVENT_ICONS: Record<string, React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>> = {
  case_created: Shield,
  donation_received: Coins,
  sighting_verified: Eye,
  agent_verification: Link2,
};

const BlockchainTimeline: React.FC<Props> = ({ events }) => {
  if (events.length === 0) {
    return (
      <div className="text-center py-12" style={{ color: "#D4CFC8" }}>
        No on-chain events yet.
      </div>
    );
  }

  return (
    <div className="relative space-y-0">
      <div
        className="absolute left-5 top-0 bottom-0 w-px"
        style={{ background: "#2A4A35" }}
      />
      {events.map((evt, i) => {
        const Icon = EVENT_ICONS[evt.event_type] ?? Link2;
        return (
          <div key={evt.id} className="relative flex gap-4 pb-6">
            <div
              className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "#1A3A2A", border: "2px solid #2A4A35" }}
            >
              <Icon size={16} style={{ color: "#4ECDC4" }} />
            </div>
            <div
              className="flex-1 rounded-xl p-4"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            >
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}
                  >
                    {evt.event_type.replace(/_/g, " ")}
                  </span>
                  <p className="text-sm mt-2" style={{ color: "#F5F0E8" }}>
                    {evt.description}
                  </p>
                </div>
                <span className="text-xs shrink-0" style={{ color: "#D4CFC8" }}>
                  {new Date(evt.created_at).toLocaleString()}
                </span>
              </div>
              {evt.tx_hash && (
                <div className="mt-2 flex items-center gap-2">
                  <code
                    className="text-xs truncate max-w-[200px]"
                    style={{ color: "#4ECDC4" }}
                  >
                    {evt.tx_hash.slice(0, 20)}...
                  </code>
                  {evt.block_number && (
                    <span className="text-xs" style={{ color: "#D4CFC8" }}>
                      Block #{evt.block_number.toLocaleString()}
                    </span>
                  )}
                </div>
              )}
              {evt.amount_usdc && (
                <div className="mt-1">
                  <span className="text-xs font-semibold" style={{ color: "#E8C547" }}>
                    {evt.amount_usdc.toFixed(2)} USDC
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BlockchainTimeline;
