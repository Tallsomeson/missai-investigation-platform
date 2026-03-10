import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Menu, X, LogOut, User } from "lucide-react";

const NAV_LINKS = [
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Cases", href: "/cases" },
  { label: "Blockchain", href: "/blockchain" },
  { label: "Pricing", href: "/pricing" },
];

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div style={{ background: "#0F1A14", minHeight: "100vh" }}>
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: "#0F1A14", borderBottom: "1px solid #2A4A35" }}
      >
        <Link to="/" className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            M
          </div>
          <span
            className="text-xl font-bold tracking-tight"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            Missai
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className="text-sm transition-colors"
              style={{
                color: location.pathname === l.href ? "#E8C547" : "#D4CFC8",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                to="/app/dashboard"
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ background: "#1A3A2A", color: "#E8C547", border: "1px solid #2A4A35" }}
              >
                Dashboard
              </Link>
              <button
                onClick={() => { logout(); navigate("/"); }}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-all"
                style={{ color: "#D4CFC8", background: "#1A3A2A" }}
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/auth/signin"
                className="text-sm transition-colors"
                style={{ color: "#D4CFC8" }}
              >
                Sign In
              </Link>
              <Link
                to="/auth/signup"
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                style={{ background: "#E8C547", color: "#0F1A14" }}
              >
                Get Started Free
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden p-2 rounded"
          style={{ color: "#F5F0E8" }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          className="md:hidden flex flex-col gap-4 px-6 py-4"
          style={{ background: "#1A3A2A", borderBottom: "1px solid #2A4A35" }}
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setMobileOpen(false)}
              style={{ color: "#D4CFC8" }}
              className="text-sm"
            >
              {l.label}
            </Link>
          ))}
          {isAuthenticated ? (
            <Link to="/app/dashboard" onClick={() => setMobileOpen(false)} style={{ color: "#E8C547" }} className="text-sm">
              Dashboard
            </Link>
          ) : (
            <Link to="/auth/signup" onClick={() => setMobileOpen(false)} className="text-sm font-semibold" style={{ color: "#E8C547" }}>
              Get Started Free
            </Link>
          )}
        </div>
      )}

      <main>{children}</main>
    </div>
  );
};

export default Layout;
