import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import CaseCard from "../components/CaseCard";
import backend from "~backend/client";
import { Loader2, SlidersHorizontal } from "lucide-react";

const ContributorCasesPage: React.FC = () => {
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [radius, setRadius] = useState(25);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await backend.cases.list({ status: "active" } as any);
        setCases(res.cases);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Active Cases Near You
          </h1>
          <p style={{ color: "#D4CFC8" }}>Help find missing persons in your community</p>
        </div>

        <div className="rounded-2xl p-4 flex items-center gap-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <SlidersHorizontal size={16} style={{ color: "#4ECDC4" }} />
          <span className="text-sm" style={{ color: "#F5F0E8" }}>
            Showing cases within <span className="font-bold" style={{ color: "#E8C547" }}>{radius}km</span>
          </span>
          <input
            type="range"
            min={5}
            max={100}
            step={5}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="flex-1"
          />
          <span className="text-xs" style={{ color: "#9E9A96" }}>100km max</span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin" style={{ color: "#E8C547" }} />
          </div>
        ) : cases.length === 0 ? (
          <div className="rounded-2xl p-12 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <p style={{ color: "#F5F0E8" }}>No active cases in this area</p>
            <p className="text-sm mt-2" style={{ color: "#D4CFC8" }}>Try expanding your radius or check back later.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm" style={{ color: "#D4CFC8" }}>{cases.length} active case{cases.length !== 1 ? "s" : ""} found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cases.map((c) => (
                <div key={c.id} className="space-y-3">
                  <CaseCard
                    case_id={c.id}
                    first_name={c.first_name}
                    age={c.age}
                    last_seen_location={c.last_seen_location}
                    days_missing={c.days_missing ?? 0}
                    status={c.status}
                    photo_url={c.photo_url}
                    share_photo_publicly={c.share_photo_publicly}
                  />
                  <Link
                    to={`/app/contribute/report?caseId=${c.id}`}
                    className="w-full block text-center py-3 rounded-xl text-sm font-semibold transition-all"
                    style={{ background: "#E8C547", color: "#0F1A14" }}
                  >
                    I've Seen This Person
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default ContributorCasesPage;
