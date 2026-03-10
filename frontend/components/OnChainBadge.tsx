import React from "react";
import { Link2 } from "lucide-react";

const OnChainBadge: React.FC = () => (
  <span
    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium"
    style={{ background: "rgba(78,205,196,0.12)", color: "#4ECDC4", border: "1px solid rgba(78,205,196,0.3)" }}
  >
    <Link2 size={10} />
    Verified on-chain
  </span>
);

export default OnChainBadge;
