import React from "react";
import { MapPin, Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  case_id: string;
  first_name: string;
  age?: number | null;
  last_seen_location: string;
  days_missing: number;
  status: string;
  photo_url?: string | null;
  share_photo_publicly?: boolean;
  onReportSighting?: () => void;
}

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  active: { bg: "rgba(239,68,68,0.15)", text: "#EF4444" },
  resolved: { bg: "rgba(78,205,196,0.15)", text: "#4ECDC4" },
  closed: { bg: "rgba(107,114,128,0.15)", text: "#9CA3AF" },
};

const CaseCard: React.FC<Props> = ({
  case_id,
  first_name,
  age,
  last_seen_location,
  days_missing,
  status,
  photo_url,
  share_photo_publicly,
  onReportSighting,
}) => {
  const statusStyle = STATUS_COLORS[status] ?? STATUS_COLORS.active;

  return (
    <div
      className="rounded-xl overflow-hidden transition-all hover:scale-[1.01]"
      style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
    >
      {/* Photo */}
      <div
        className="h-36 flex items-center justify-center"
        style={{ background: "#0F1A14" }}
      >
        {photo_url && share_photo_publicly ? (
          <img src={photo_url} alt={first_name} className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2" style={{ color: "#2A4A35" }}>
            <User size={40} />
            <span className="text-xs">Photo withheld</span>
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold" style={{ color: "#F5F0E8" }}>
              {first_name}
              {age ? `, ${age}` : ""}
            </h3>
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: statusStyle.bg, color: statusStyle.text }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold" style={{ color: "#E8C547" }}>
              {days_missing}
            </div>
            <div className="text-xs" style={{ color: "#D4CFC8" }}>days missing</div>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs" style={{ color: "#D4CFC8" }}>
          <MapPin size={12} style={{ color: "#4ECDC4" }} />
          {last_seen_location}
        </div>
        {onReportSighting && (
          <button
            onClick={onReportSighting}
            className="w-full py-2 rounded-lg text-xs font-semibold transition-all"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            Report Sighting
          </button>
        )}
      </div>
    </div>
  );
};

export default CaseCard;
