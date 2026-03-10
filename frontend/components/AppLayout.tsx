import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  LayoutDashboard,
  Search,
  Map,
  Users,
  Settings,
  Bell,
  LogOut,
  ChevronRight,
  Coins,
  Heart,
  FileText,
  Link2,
  Zap,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  {
    label: "Investigation",
    icon: Search,
    children: [
      { label: "Overview", href: "/app/investigation" },
      { label: "Agent Feed", href: "/app/investigation/agents" },
      { label: "Leads", href: "/app/investigation/leads" },
      { label: "Evidence", href: "/app/investigation/evidence" },
      { label: "Blockchain", href: "/app/investigation/blockchain" },
    ],
  },
  {
    label: "Contribute",
    icon: Users,
    children: [
      { label: "Active Cases", href: "/app/contribute/cases" },
      { label: "Report Sighting", href: "/app/contribute/report" },
      { label: "Token Wallet", href: "/app/contribute/tokens" },
    ],
  },
  { label: "Fundraising", href: "/app/fundraising", icon: Heart },
  { label: "Settings", href: "/app/settings", icon: Settings },
];

const BOTTOM_TABS = [
  { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { label: "Investigation", href: "/app/investigation", icon: Search },
  { label: "Cases", href: "/app/contribute/cases", icon: Map },
  { label: "Contribute", href: "/app/contribute/report", icon: Zap },
  { label: "Settings", href: "/app/settings", icon: Settings },
];

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [expanded, setExpanded] = useState<string[]>(["Investigation", "Contribute"]);

  const toggleExpand = (label: string) => {
    setExpanded((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const isActive = (href: string) => location.pathname === href;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#0F1A14" }}>
      {/* Sidebar (desktop) */}
      <aside
        className="hidden md:flex flex-col w-64 shrink-0 h-full overflow-y-auto"
        style={{ background: "#0F1A14", borderRight: "1px solid #2A4A35" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 px-5 py-5" style={{ borderBottom: "1px solid #2A4A35" }}>
          <Link to="/" className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              M
            </div>
            <span
              className="text-lg font-bold"
              style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
            >
              Missai
            </span>
          </Link>
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            if ("href" in item && item.href) {
              const href = item.href as string;
              return (
                <Link
                  key={href}
                  to={href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
                  style={{
                    background: isActive(href) ? "#1A3A2A" : "transparent",
                    color: isActive(href) ? "#E8C547" : "#D4CFC8",
                    border: isActive(href) ? "1px solid #2A4A35" : "1px solid transparent",
                  }}
                >
                  <item.icon size={16} />
                  {item.label}
                </Link>
              );
            }
            return (
              <div key={item.label}>
                <button
                  onClick={() => toggleExpand(item.label)}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm transition-all"
                  style={{ color: "#D4CFC8" }}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={16} />
                    {item.label}
                  </div>
                  <ChevronRight
                    size={14}
                    className="transition-transform"
                    style={{ transform: expanded.includes(item.label) ? "rotate(90deg)" : "rotate(0deg)" }}
                  />
                </button>
                {expanded.includes(item.label) && (
                  <div className="ml-7 mt-1 space-y-1">
                    {item.children?.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        className="block px-3 py-1.5 rounded-lg text-xs transition-all"
                        style={{
                          color: isActive(child.href) ? "#E8C547" : "#D4CFC8",
                          background: isActive(child.href) ? "#1A3A2A" : "transparent",
                        }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* User section */}
        <div className="p-4" style={{ borderTop: "1px solid #2A4A35" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: "#2A4A35", color: "#E8C547" }}
              >
                {user?.name?.charAt(0) ?? "U"}
              </div>
              <div>
                <p className="text-xs font-medium" style={{ color: "#F5F0E8" }}>
                  {user?.name}
                </p>
                <p className="text-xs" style={{ color: "#D4CFC8" }}>
                  {user?.role}
                </p>
              </div>
            </div>
            <button
              onClick={() => { logout(); navigate("/"); }}
              className="p-1.5 rounded transition-colors"
              style={{ color: "#D4CFC8" }}
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-6 py-4 shrink-0"
          style={{ background: "#0F1A14", borderBottom: "1px solid #2A4A35" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "#4ECDC4" }}
            />
            <span className="text-sm" style={{ color: "#4ECDC4" }}>
              System Active
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg" style={{ color: "#D4CFC8" }}>
              <Bell size={16} />
            </button>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: "#2A4A35", color: "#E8C547" }}
            >
              {user?.name?.charAt(0) ?? "U"}
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>

        {/* Bottom tab bar (mobile) */}
        <nav
          className="md:hidden flex items-center justify-around py-2 shrink-0"
          style={{ background: "#1A3A2A", borderTop: "1px solid #2A4A35" }}
        >
          {BOTTOM_TABS.map((tab) => (
            <Link
              key={tab.href}
              to={tab.href}
              className="flex flex-col items-center gap-1 px-3 py-1"
              style={{ color: isActive(tab.href) ? "#E8C547" : "#D4CFC8" }}
            >
              <tab.icon size={18} />
              <span className="text-xs">{tab.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default AppLayout;
