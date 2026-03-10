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

      <footer className="py-20 px-6 mt-20" style={{ background: "#0F1A14", borderTop: "1px solid #2A4A35" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
          <div className="col-span-2 lg:col-span-1 space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ background: "#E8C547", color: "#0F1A14" }}
              >
                M
              </div>
              <span
                className="text-2xl font-bold tracking-tight"
                style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
              >
                Missai
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
              The global investigation platform for missing persons, powered by ethical AI and blockchain transparency.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-wider text-xs" style={{ color: "#E8C547" }}>Platform</h4>
            <ul className="space-y-2">
              <li><Link to="/features" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Features</Link></li>
              <li><Link to="/how-it-works" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>How It Works</Link></li>
              <li><Link to="/cases" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Active Cases</Link></li>
              <li><Link to="/blockchain" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Blockchain</Link></li>
              <li><Link to="/pricing" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Pricing</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-wider text-xs" style={{ color: "#E8C547" }}>Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>About Us</Link></li>
              <li><Link to="/about/story" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Our Story</Link></li>
              <li><Link to="/about/mission" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Our Mission</Link></li>
              <li><Link to="/success-stories" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Success Stories</Link></li>
              <li><Link to="/open-source" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Open Source</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-wider text-xs" style={{ color: "#E8C547" }}>Resources</h4>
            <ul className="space-y-2">
              <li><Link to="/resources/docs" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Documentation</Link></li>
              <li><Link to="/resources/blog" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Blog</Link></li>
              <li><Link to="/support/help" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Help Center</Link></li>
              <li><Link to="/partners" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Partners</Link></li>
              <li><Link to="/get-involved" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Get Involved</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-wider text-xs" style={{ color: "#E8C547" }}>Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/legal/privacy" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Terms of Service</Link></li>
              <li><Link to="/legal/security" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Security</Link></li>
              <li><Link to="/legal/ethics" className="text-sm hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Ethical AI</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: "1px solid #2A4A35" }}>
          <p className="text-xs" style={{ color: "#D4CFC8" }}>© 2026 Missai. All rights reserved. Built as a Digital Public Good.</p>
          <div className="flex gap-6">
            <a href="https://github.com/missai" className="text-xs hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>GitHub</a>
            <a href="#" className="text-xs hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Discord</a>
            <a href="#" className="text-xs hover:text-white transition-colors" style={{ color: "#D4CFC8" }}>Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
