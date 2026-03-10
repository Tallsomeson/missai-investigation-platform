import React from "react";
import { Coins } from "lucide-react";

interface Props {
  amount: number;
}

const MissTokenChip: React.FC<Props> = ({ amount }) => (
  <span
    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
    style={{ background: "rgba(232,197,71,0.15)", color: "#E8C547", border: "1px solid rgba(232,197,71,0.3)" }}
  >
    <Coins size={10} />
    {amount} MISS
  </span>
);

export default MissTokenChip;
