import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import CaseCard from "../components/CaseCard";
import backend from "~backend/client";
import { Search, Filter, Map, Grid, Globe, Users, Share2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type CaseStatus = "all" | "active" | "resolved" | "closed";

const PublicCasesPage: React.FC = () => {
  const navigate = useNavigate();
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<CaseStatus>("all");
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");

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
      <div className="py-20 px-6" style={{ background: "#0F1A14", minHeight: "100vh" }}>
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-4">
              <h1
                className="text-5xl font-bold"
                style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
              >
                Active Cases Map
              </h1>
              <p className="text-lg max-w-2xl" style={{ color: "#D4CFC8" }}>
                Help find missing persons — report a sighting if you recognize anyone. Your contribution could be the key to a reunion.
              </p>
            </div>
            <div className="flex p-1 rounded-xl bg-[#1A3A2A] border border-[#2A4A35]">
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#E8C547] text-[#0F1A14]' : 'text-[#D4CFC8] hover:text-white'}`}
              >
                <Grid size={20} />
              </button>
              <button 
                onClick={() => setViewMode("map")}
                className={`p-2 rounded-lg transition-all ${viewMode === 'map' ? 'bg-[#E8C547] text-[#0F1A14]' : 'text-[#D4CFC8] hover:text-white'}`}
              >
                <Map size={20} />
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            <div className="relative flex-1 w-full">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2"
                style={{ color: "#D4CFC8" }}
              />
              <input
                type="text"
                placeholder="Search by name, age, or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-2xl text-lg outline-none transition-all focus:border-[#E8C547]"
                style={{
                  background: "#1A3A2A",
                  border: "1px solid #2A4A35",
                  color: "#F5F0E8",
                }}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
              {(["all", "active", "resolved", "closed"] as CaseStatus[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className="px-6 py-4 rounded-xl text-sm font-bold transition-all capitalize whitespace-nowrap"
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

          {viewMode === "map" ? (
            <div className="w-full aspect-[21/9] rounded-[40px] bg-[#1A3A2A] border border-[#2A4A35] flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
               <div className="text-center space-y-4 relative z-10">
                  <Globe size={64} className="mx-auto text-[#4ECDC4] animate-pulse" />
                  <h3 className="text-2xl font-bold text-white">Global Investigation Map</h3>
                  <p style={{ color: "#D4CFC8" }}>Interactive heatmap of active investigations and reported sightings.</p>
                  <div className="flex justify-center gap-4">
                     <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#E8C547]"></div>
                        <span className="text-xs text-[#D4CFC8]">High Priority</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#4ECDC4]"></div>
                        <span className="text-xs text-[#D4CFC8]">Active Sighting</span>
                     </div>
                  </div>
               </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {loading ? (
                [...Array(8)].map((_, i) => (
                  <div key={i} className="rounded-3xl h-96 animate-pulse bg-[#1A3A2A]" />
                ))
              ) : filtered.length === 0 ? (
                <div className="col-span-full text-center py-32 space-y-6">
                  <Users size={48} className="mx-auto text-[#2A4A35]" />
                  <div className="space-y-2">
                    <p className="text-2xl font-bold text-white">No cases found</p>
                    <p style={{ color: "#D4CFC8" }}>Try adjusting your filters or search terms.</p>
                  </div>
                </div>
              ) : (
                filtered.map((c) => (
                  <div key={c.id} className="group relative rounded-[32px] overflow-hidden bg-[#1A3A2A] border border-[#2A4A35] transition-all hover:scale-[1.02] hover:border-[#E8C547]">
                    <div className="aspect-[4/5] relative overflow-hidden bg-gray-800">
                      {c.photo_url && c.share_photo_publicly ? (
                        <img src={c.photo_url} alt={c.first_name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#2A4A35]">
                           <Users size={64} />
                        </div>
                      )}
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-black/60 text-white backdrop-blur-sm border border-white/10">
                        {c.status}
                      </div>
                      <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                        <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "DM Serif Display, serif" }}>{c.first_name}, {c.age}</h3>
                        <p className="text-sm text-[#D4CFC8] flex items-center gap-1">
                          <Map size={12} />
                          {c.last_seen_location}
                        </p>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between items-center text-xs">
                        <span style={{ color: "#D4CFC8" }}>Missing for {c.days_missing ?? 0} days</span>
                        <div className="flex gap-2">
                          <button className="p-2 rounded-lg bg-[#0F1A14] text-[#D4CFC8] hover:text-white transition-colors">
                            <Share2 size={16} />
                          </button>
                        </div>
                      </div>
                      <button 
                        onClick={() => navigate("/auth/signup")}
                        className="w-full py-3 rounded-xl font-bold text-sm bg-[#E8C547] text-[#0F1A14] transition-all hover:bg-white"
                      >
                        I've Seen This Person
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          <div className="p-12 rounded-[40px] text-center space-y-6" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
            <h2 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Can't find who you're looking for?</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#D4CFC8" }}>Our agents can help. Report a new missing person case and activate the 7-agent investigation pipeline instantly.</p>
            <Link
              to="/auth/signup"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105"
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              Report a Case Now
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PublicCasesPage;
