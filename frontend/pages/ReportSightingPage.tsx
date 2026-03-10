import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import MissTokenChip from "../components/MissTokenChip";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { Upload, MapPin, Loader2, Eye, EyeOff } from "lucide-react";

const ReportSightingPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  const [caseId, setCaseId] = useState(searchParams.get("caseId") ?? "");
  const [cases, setCases] = useState<any[]>([]);
  const [description, setDescription] = useState("");
  const [latitude, setLatitude] = useState<string>("");
  const [longitude, setLongitude] = useState<string>("");
  const [locationDesc, setLocationDesc] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await backend.cases.list({ status: "active" } as any);
        setCases(res.cases);
        if (!caseId && res.cases.length > 0) {
          setCaseId(res.cases[0].id);
        }
      } catch (err) {
        console.error(err);
      }
    };
    load();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLatitude(String(pos.coords.latitude.toFixed(6)));
        setLongitude(String(pos.coords.longitude.toFixed(6)));
      });
    }
  }, []);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await backend.storage.uploadUrl({ filename: file.name, contentType: file.type } as any);
      const url = (res as any).upload_url;
      const publicUrl = (res as any).public_url;
      await fetch(url, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
      setPhotoUrl(publicUrl);
    } catch (err) {
      console.error(err);
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseId || !description) return;
    setSubmitting(true);
    try {
      await backend.sightings.submit({
        case_id: caseId,
        contributor_id: user?.id ?? null,
        photo_url: photoUrl ?? null,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        location_description: locationDesc || null,
        description,
        anonymous,
      } as any);
      toast({ title: "Sighting submitted!", description: "Thank you. The Verification Agent will review it." });
      navigate("/app/contribute/cases");
    } catch (err) {
      console.error(err);
      toast({ title: "Submission failed", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-lg space-y-6">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Report a Sighting
          </h1>
          <p style={{ color: "#D4CFC8" }}>Your information could bring someone home</p>
        </div>

        <div className="rounded-2xl p-4 flex items-center justify-between" style={{ background: "rgba(78,205,196,0.08)", border: "1px solid rgba(78,205,196,0.2)" }}>
          <span className="text-sm" style={{ color: "#D4CFC8" }}>This sighting could earn you</span>
          <MissTokenChip amount={50} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Case</label>
            <select
              value={caseId}
              onChange={(e) => setCaseId(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl text-sm appearance-none"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35", color: "#F5F0E8" }}
            >
              <option value="">Select a case...</option>
              {cases.map((c) => (
                <option key={c.id} value={c.id}>{c.first_name}{c.age ? `, ${c.age}` : ""} — {c.last_seen_location}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Photo or Video (optional)</label>
            <label
              className="flex flex-col items-center justify-center w-full h-36 rounded-xl cursor-pointer transition-all"
              style={{ border: "2px dashed #2A4A35", background: "#1A3A2A" }}
            >
              {photoUrl ? (
                <img src={photoUrl} alt="Sighting" className="h-full w-full object-cover rounded-xl" />
              ) : uploading ? (
                <Loader2 size={24} className="animate-spin" style={{ color: "#E8C547" }} />
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload size={24} style={{ color: "#4ECDC4" }} />
                  <span className="text-sm" style={{ color: "#D4CFC8" }}>Upload photo or video</span>
                </div>
              )}
              <input type="file" className="hidden" onChange={handlePhotoUpload} accept="image/*,video/*" />
            </label>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider flex items-center gap-1" style={{ color: "#9E9A96" }}>
              <MapPin size={12} style={{ color: "#4ECDC4" }} /> Location (GPS coordinates)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Latitude"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                className="px-4 py-3 rounded-xl text-sm"
                style={{ background: "#1A3A2A", border: "1px solid #2A4A35", color: "#F5F0E8" }}
              />
              <input
                type="text"
                placeholder="Longitude"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                className="px-4 py-3 rounded-xl text-sm"
                style={{ background: "#1A3A2A", border: "1px solid #2A4A35", color: "#F5F0E8" }}
              />
            </div>
            <input
              type="text"
              placeholder="Location description (e.g., Near Central Market, Nairobi)"
              value={locationDesc}
              onChange={(e) => setLocationDesc(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35", color: "#F5F0E8" }}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>What did you see?</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              placeholder="Any detail helps — what were they wearing, where were they going, who were they with?"
              className="w-full px-4 py-3 rounded-xl text-sm resize-none"
              style={{ background: "#1A3A2A", border: "1px solid #2A4A35", color: "#F5F0E8" }}
            />
          </div>

          <div
            className="flex items-center justify-between p-4 rounded-xl cursor-pointer"
            style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
            onClick={() => setAnonymous(!anonymous)}
          >
            <div>
              <p className="text-sm font-medium" style={{ color: "#F5F0E8" }}>Submit Anonymously</p>
              <p className="text-xs" style={{ color: "#D4CFC8" }}>Your identity stays private while still allowing verification</p>
            </div>
            <div className="flex items-center gap-2">
              {anonymous ? <EyeOff size={16} style={{ color: "#4ECDC4" }} /> : <Eye size={16} style={{ color: "#9E9A96" }} />}
              <div
                className="w-10 h-5 rounded-full transition-all relative"
                style={{ background: anonymous ? "#4ECDC4" : "#2A4A35" }}
              >
                <div
                  className="absolute top-0.5 w-4 h-4 rounded-full transition-all"
                  style={{ background: "#F5F0E8", left: anonymous ? "calc(100% - 18px)" : "2px" }}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || !caseId || !description}
            className="w-full py-4 rounded-xl font-semibold text-sm transition-all disabled:opacity-50"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            {submitting ? <Loader2 size={16} className="animate-spin inline mr-2" /> : null}
            Submit Sighting
          </button>
        </form>
      </div>
    </AppLayout>
  );
};

export default ReportSightingPage;
