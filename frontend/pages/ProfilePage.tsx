import React, { useState } from "react";
import AppLayout from "../components/AppLayout";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Link2, Copy, Check } from "lucide-react";

const ProfilePage: React.FC = () => {
  const { user, login } = useAuth();
  const { toast } = useToast();
  const [name, setName] = useState(user?.name ?? "");
  const [language, setLanguage] = useState(user?.language ?? "en");
  const [country, setCountry] = useState(user?.country ?? "");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const res = await backend.users.update({ id: user.id, name, language, country: country || null } as any);
      login(res.user as any);
      toast({ title: "Profile updated!" });
    } catch (err) {
      console.error(err);
      toast({ title: "Update failed", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const copyWallet = () => {
    if (user?.wallet_address) {
      navigator.clipboard.writeText(user.wallet_address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const LANGUAGES = [
    { code: "en", label: "English" },
    { code: "fr", label: "Français" },
    { code: "ar", label: "العربية" },
    { code: "sw", label: "Kiswahili" },
    { code: "yo", label: "Yoruba" },
    { code: "zu", label: "Zulu" },
    { code: "pt", label: "Português" },
    { code: "es", label: "Español" },
    { code: "hi", label: "हिन्दी" },
    { code: "zh", label: "中文" },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 max-w-lg">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            My Profile
          </h1>
          <p style={{ color: "#D4CFC8" }}>Manage your account details</p>
        </div>

        <div className="rounded-2xl p-6 flex flex-col items-center gap-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold" style={{ background: "#0F1A14", color: "#E8C547" }}>
            {user?.name?.charAt(0) ?? "U"}
          </div>
          <div className="text-center">
            <p className="font-semibold text-lg" style={{ color: "#F5F0E8" }}>{user?.name}</p>
            <p className="text-sm" style={{ color: "#D4CFC8" }}>{user?.email}</p>
            <div className="flex gap-2 mt-2 justify-center">
              <span className="text-xs px-2 py-0.5 rounded-full capitalize" style={{ background: "rgba(232,197,71,0.1)", color: "#E8C547" }}>
                {user?.role}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full capitalize" style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}>
                {user?.plan_type}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl p-6 space-y-5" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <h2 className="text-sm font-semibold" style={{ color: "#F5F0E8" }}>Edit Profile</h2>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm"
              style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm appearance-none"
              style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Country</label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g. Botswana"
              className="w-full px-4 py-3 rounded-xl text-sm"
              style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-50"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            {saving ? <Loader2 size={16} className="animate-spin inline mr-2" /> : null}
            Save Changes
          </button>
        </div>

        {user?.wallet_address && (
          <div className="rounded-2xl p-6 space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
            <div className="flex items-center gap-2">
              <Link2 size={16} style={{ color: "#4ECDC4" }} />
              <h2 className="text-sm font-semibold" style={{ color: "#F5F0E8" }}>Blockchain Wallet</h2>
            </div>
            <p className="text-xs" style={{ color: "#D4CFC8" }}>
              Your wallet controls your on-chain case record and MISS token balance. We never hold your private keys.
            </p>
            <div className="flex items-center gap-3">
              <code className="flex-1 text-xs px-3 py-2 rounded-lg font-mono" style={{ background: "#0F1A14", color: "#4ECDC4" }}>
                {user.wallet_address.slice(0, 20)}...{user.wallet_address.slice(-8)}
              </code>
              <button onClick={copyWallet} className="p-2 rounded-lg transition-all" style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}>Polygon</span>
              <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(78,205,196,0.1)", color: "#4ECDC4" }}>Gas Sponsored ✓</span>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default ProfilePage;
