import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import CaseCard from "../components/CaseCard";
import backend from "~backend/client";
import { Search, Filter } from "lucide-react";

type CaseStatus = "all" | "active" | "resolved" | "closed";

const PublicCasesPage: React.FC = () => {
  const navigate = useNavigate();
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<CaseStatus>("all");

  useEffect(() => {
    const fetchCases = async () => {
      setLoading(true);
      try {
        const params: { isPublic: string; status?: string } = { isPublic: "true" };
        if (status !== "all") params.status = status;
        const res = await backend.cases.list(params as any);
        setCases(res.cases);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, [status]);

  const filtered = cases.filter((c) =>
    c.first_name.toLowerCase().includes(search.toLowerCase()) ||
    c.last_seen_location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="py-12 px-6" style={{ background: "#0F1A14", minHeight: "100vh" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <h1
              className="text-4xl font-bold"
              style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
            >
              Active Cases
            </h1>
            <p style={{ color: "#D4CFC8" }}>
              Help find missing persons — report a sighting if you recognize anyone.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "#D4CFC8" }}
              />
              <input
                type="text"
                placeholder="Search by name or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
                style={{
                  background: "#1A3A2A",
                  border: "1px solid #2A4A35",
                  color: "#F5F0E8",
                }}
              />
            </div>
            <div className="flex gap-2">
              {(["all", "active", "resolved", "closed"] as CaseStatus[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all capitalize"
                  style={{
                    background: status === s ? "#E8C547" : "#1A3A2A",
                    color: status === s ? "#0F1A14" : "#D4CFC8",
                    border: "1px solid #2A4A35",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Cases grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl h-72 animate-pulse"
                  style={{ background: "#1A3A2A" }}
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20" style={{ color: "#D4CFC8" }}>
              <p className="text-xl mb-4">No cases found</p>
              <p className="text-sm">Be the first to report a missing person.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((c) => (
                <CaseCard
                  key={c.id}
                  case_id={c.id}
                  first_name={c.first_name}
                  age={c.age}
                  last_seen_location={c.last_seen_location}
                  days_missing={c.days_missing ?? 0}
                  status={c.status}
                  photo_url={c.photo_url}
                  share_photo_publicly={c.share_photo_publicly}
                  onReportSighting={() => navigate("/auth/signup")}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PublicCasesPage;
