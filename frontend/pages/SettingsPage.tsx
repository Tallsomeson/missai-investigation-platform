import React from "react";
import { Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { useAuth } from "../contexts/AuthContext";
import { User, Shield, Bell, Palette, Link2, CreditCard, HelpCircle, ChevronRight } from "lucide-react";

const SETTINGS_GROUPS = [
  {
    title: "Account",
    items: [
      { label: "Profile", description: "Name, language, country", href: "/app/settings/profile", icon: User },
      { label: "Security", description: "Password, 2FA, sessions", href: "/app/settings/profile", icon: Shield },
    ],
  },
  {
    title: "Preferences",
    items: [
      { label: "Notifications", description: "Alerts, push, email preferences", href: "/app/settings/profile", icon: Bell },
      { label: "Appearance", description: "Language, font size, high contrast", href: "/app/settings/profile", icon: Palette },
    ],
  },
  {
    title: "Blockchain",
    items: [
      { label: "Wallet Settings", description: "Connected wallet, gas sponsorship, on-chain preferences", href: "/app/settings/profile", icon: Link2 },
    ],
  },
  {
    title: "Help & Legal",
    items: [
      { label: "Help Center", description: "Documentation, tutorials, support tickets", href: "/", icon: HelpCircle },
      { label: "Billing", description: "Subscription plan and payment methods", href: "/pricing", icon: CreditCard },
    ],
  },
];

const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <AppLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Settings
          </h1>
          <p style={{ color: "#D4CFC8" }}>Manage your account and preferences</p>
        </div>

        <div className="rounded-2xl p-4 flex items-center gap-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold shrink-0" style={{ background: "#0F1A14", color: "#E8C547" }}>
            {user?.name?.charAt(0) ?? "U"}
          </div>
          <div className="flex-1">
            <p className="font-semibold" style={{ color: "#F5F0E8" }}>{user?.name}</p>
            <p className="text-sm" style={{ color: "#D4CFC8" }}>{user?.email}</p>
            <span className="text-xs px-2 py-0.5 rounded-full capitalize mt-1 inline-block" style={{ background: "rgba(232,197,71,0.1)", color: "#E8C547" }}>
              {user?.role} · {user?.plan_type}
            </span>
          </div>
          <Link to="/app/settings/profile" style={{ color: "#4ECDC4" }}>
            <ChevronRight size={16} />
          </Link>
        </div>

        {SETTINGS_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1">
            <p className="text-xs uppercase tracking-widest px-1" style={{ color: "#4ECDC4" }}>{group.title}</p>
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #2A4A35" }}>
              {group.items.map((item, i) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="flex items-center gap-4 p-4 transition-colors hover:bg-[#1A3A2A]"
                  style={{
                    background: "#1A3A2A",
                    borderBottom: i < group.items.length - 1 ? "1px solid #2A4A35" : "none",
                  }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#0F1A14" }}>
                    <item.icon size={16} style={{ color: "#4ECDC4" }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ color: "#F5F0E8" }}>{item.label}</p>
                    <p className="text-xs" style={{ color: "#D4CFC8" }}>{item.description}</p>
                  </div>
                  <ChevronRight size={14} style={{ color: "#6E6A66" }} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
};

export default SettingsPage;
