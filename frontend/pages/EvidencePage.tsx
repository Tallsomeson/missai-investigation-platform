import React, { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout";
import OnChainBadge from "../components/OnChainBadge";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, Image, FileText, Upload } from "lucide-react";

const EvidencePage: React.FC = () => {
  const { user } = useAuth();
  const [caseId, setCaseId] = useState<string | null>(null);
  const [evidence, setEvidence] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      try {
        const casesRes = await backend.cases.list({ userId: user.id } as any);
        if (casesRes.cases.length > 0) {
          const cId = casesRes.cases[0].id;
          setCaseId(cId);
          const evRes = await backend.cases.get({ id: cId } as any);
          setEvidence((evRes as any).evidence ?? []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !caseId) return;
    setUploading(true);
    try {
      const res = await backend.storage.uploadUrl({ filename: file.name, contentType: file.type } as any);
      const url = (res as any).upload_url;
      const publicUrl = (res as any).public_url;
      await fetch(url, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
      setEvidence((prev) => [...prev, {
        id: crypto.randomUUID(),
        case_id: caseId,
        source: "Uploaded by Family",
        evidence_type: file.type.startsWith("image/") ? "photo" : "document",
        url: publicUrl,
        description: file.name,
        created_at: new Date().toISOString(),
      }]);
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const extractedFeatures = evidence
    .flatMap((e) => e.extracted_features ? Object.values(e.extracted_features) : [])
    .filter(Boolean)
    .slice(0, 10);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              Evidence Repository
            </h1>
            <p style={{ color: "#D4CFC8" }}>All case evidence with chain-of-custody tracking</p>
          </div>
          <label
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
            {uploading ? "Uploading..." : "Add Evidence"}
            <input type="file" className="hidden" onChange={handleUpload} accept="image/*,video/*,.pdf" />
          </label>
        </div>

        {extractedFeatures.length > 0 && (
          <div className="rounded-2xl p-4 space-y-3" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <p className="text-sm font-semibold" style={{ color: "#F5F0E8" }}>AI-Extracted Features</p>
            <div className="flex flex-wrap gap-2">
              {extractedFeatures.map((f, i) => (
                <span key={i} className="px-3 py-1 rounded-full text-xs" style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4", border: "1px solid rgba(78,205,196,0.3)" }}>
                  {String(f)}
                </span>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin" style={{ color: "#E8C547" }} />
          </div>
        ) : evidence.length === 0 ? (
          <div className="rounded-2xl p-12 text-center space-y-4" style={{ background: "#1A3A2A", border: "1px dashed #2A4A35" }}>
            <Image size={48} className="mx-auto opacity-40" style={{ color: "#D4CFC8" }} />
            <p style={{ color: "#F5F0E8" }}>No evidence uploaded yet</p>
            <p className="text-sm" style={{ color: "#D4CFC8" }}>Upload photos, videos, or documents. The Vision Agent will analyze them automatically.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {evidence.map((item) => (
              <div key={item.id} className="rounded-2xl overflow-hidden" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                {item.url && item.evidence_type === "photo" ? (
                  <img src={item.url} alt={item.description ?? "Evidence"} className="w-full h-40 object-cover" />
                ) : (
                  <div className="w-full h-40 flex items-center justify-center" style={{ background: "#0F1A14" }}>
                    <FileText size={40} style={{ color: "#4ECDC4" }} />
                  </div>
                )}
                <div className="p-3 space-y-1">
                  <p className="text-sm font-medium truncate" style={{ color: "#F5F0E8" }}>{item.description ?? "Evidence item"}</p>
                  <p className="text-xs" style={{ color: "#9E9A96" }}>{item.source}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs" style={{ color: "#6E6A66" }}>{new Date(item.created_at).toLocaleDateString()}</p>
                    {item.on_chain_hash && <OnChainBadge />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default EvidencePage;
