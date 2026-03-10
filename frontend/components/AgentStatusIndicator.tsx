import React from "react";

interface Props {
  status: "active" | "finding" | "idle";
  size?: number;
}

const STATUS_COLORS: Record<string, string> = {
  active: "#4ECDC4",
  finding: "#E8C547",
  idle: "#6B7280",
};

const AgentStatusIndicator: React.FC<Props> = ({ status, size = 8 }) => {
  const color = STATUS_COLORS[status] ?? STATUS_COLORS.idle;
  return (
    <span className="relative inline-flex">
      <span
        className="animate-ping absolute inline-flex rounded-full opacity-75"
        style={{
          width: size,
          height: size,
          background: color,
          display: status === "idle" ? "none" : undefined,
        }}
      />
      <span
        className="relative inline-flex rounded-full"
        style={{ width: size, height: size, background: color }}
      />
    </span>
  );
};

export default AgentStatusIndicator;
