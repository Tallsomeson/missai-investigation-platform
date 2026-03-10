import React, { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Plus, Link2, DollarSign } from "lucide-react";

const FundraisingPage: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [caseId, setCaseId] = useState("");
  const [cases, setCases] = useState<any[]>([]);

  const [form, setForm] = useState({
    title: "",
    story: "",
    goalUsdc: "",
    isPublic: true,
    showDonors: true,
  });

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      try {
        const casesRes = await backend.cases.list({ userId: user.id } as any);
        setCases(casesRes.cases);
        if (casesRes.cases.length > 0) {
          setCaseId(casesRes.cases[0].id);
          const campaignsRes = await backend.fundraising.listCampaigns({ caseId: casesRes.cases[0].id } as any);
          setCampaigns(campaignsRes.campaigns);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseId || !form.title || !form.goalUsdc) return;
    setCreating(true);
    try {
      const res = await backend.fundraising.createCampaign({
        case_id: caseId,
        family_user_id: user!.id,
        title: form.title,
        story: form.story || null,
        goal_usdc: parseFloat(form.goalUsdc),
        is_public: form.isPublic,
        show_donors: form.showDonors,
      } as any);
      setCampaigns((prev) => [...prev, res.campaign]);
      setShowForm(false);
      setForm({ title: "", story: "", goalUsdc: "", isPublic: true, showDonors: true });
      toast({ title: "Campaign created!", description: "Your fundraising campaign is now live." });
    } catch (err) {
      console.error(err);
      toast({ title: "Failed to create campaign", variant: "destructive" });
    } finally {
      setCreating(false);
    }
  };

  const formatAmount = (amount: number) => `$${amount.toFixed(2)} USDC`;

  return (
    <AppLayout>
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              On-Chain Fundraising
            </h1>
            <p style={{ color: "#D4CFC8" }}>Transparent fundraising with blockchain accountability</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            <Plus size={16} /> Create Campaign
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="rounded-2xl p-6 space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <h2 className="text-lg font-semibold" style={{ color: "#F5F0E8" }}>New Campaign</h2>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Case</label>
              <select
                value={caseId}
                onChange={(e) => setCaseId(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl text-sm"
                style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
              >
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>{c.first_name} — {c.last_seen_location}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Campaign Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                placeholder="Help find our daughter Amara"
                className="w-full px-4 py-3 rounded-xl text-sm"
                style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Story</label>
              <textarea
                value={form.story}
                onChange={(e) => setForm({ ...form, story: e.target.value })}
                rows={4}
                placeholder="Share your story to connect with donors..."
                className="w-full px-4 py-3 rounded-xl text-sm resize-none"
                style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Goal (USDC)</label>
              <div className="relative">
                <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#9E9A96" }} />
                <input
                  type="number"
                  value={form.goalUsdc}
                  onChange={(e) => setForm({ ...form, goalUsdc: e.target.value })}
                  required
                  min="1"
                  placeholder="1000"
                  className="w-full pl-9 pr-4 py-3 rounded-xl text-sm"
                  style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button type="submit" disabled={creating} className="flex-1 py-3 rounded-xl font-semibold text-sm" style={{ background: "#E8C547", color: "#0F1A14" }}>
                {creating ? <Loader2 size={16} className="animate-spin inline mr-2" /> : null}
                Create Campaign
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 rounded-xl text-sm" style={{ border: "1px solid #2A4A35", color: "#D4CFC8" }}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin" style={{ color: "#E8C547" }} />
          </div>
        ) : campaigns.length === 0 ? (
          <div className="rounded-2xl p-12 text-center space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <p style={{ color: "#F5F0E8" }}>No campaigns yet</p>
            <p className="text-sm" style={{ color: "#D4CFC8" }}>Create a fundraising campaign to receive community support with full on-chain transparency.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {campaigns.map((campaign) => {
              const pct = Math.min(100, Math.round((campaign.current_amount_usdc / campaign.goal_usdc) * 100));
              return (
                <div key={campaign.id} className="rounded-2xl p-6 space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: "#F5F0E8" }}>{campaign.title}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full capitalize" style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}>
                        {campaign.status}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xl font-bold" style={{ color: "#E8C547" }}>{formatAmount(campaign.current_amount_usdc)}</p>
                      <p className="text-xs" style={{ color: "#9E9A96" }}>of {formatAmount(campaign.goal_usdc)} goal</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs" style={{ color: "#9E9A96" }}>
                      <span>{pct}% funded</span>
                      <span>{formatAmount(campaign.goal_usdc - campaign.current_amount_usdc)} remaining</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: "#0F1A14" }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, background: "#E8C547" }}
                      />
                    </div>
                  </div>

                  {campaign.story && (
                    <p className="text-sm italic" style={{ color: "#D4CFC8" }}>{campaign.story}</p>
                  )}

                  {campaign.on_chain_address && (
                    <div className="flex items-center gap-2">
                      <Link2 size={12} style={{ color: "#4ECDC4" }} />
                      <code className="text-xs" style={{ color: "#4ECDC4" }}>
                        {campaign.on_chain_address.slice(0, 16)}...
                      </code>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default FundraisingPage;
