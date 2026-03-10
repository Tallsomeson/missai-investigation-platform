import React from "react";

interface Props {
  score: number;
  size?: "sm" | "md";
}

const ConfidenceBadge: React.FC<Props> = ({ score, size = "md" }) => {
  const pct = Math.round(score * 100);
  let bg = "#374151";
  let color = "#9CA3AF";

  if (pct >= 75) {
    bg = "rgba(78,205,196,0.15)";
    color = "#4ECDC4";
  } else if (pct >= 50) {
    bg = "rgba(232,197,71,0.15)";
    color = "#E8C547";
  }

  const padding = size === "sm" ? "2px 6px" : "3px 10px";
  const fontSize = size === "sm" ? "10px" : "12px";

  return (
    <span
      className="rounded-full font-semibold"
      style={{ background: bg, color, padding, fontSize }}
    >
      {pct}%
    </span>
  );
};

export default ConfidenceBadge;
