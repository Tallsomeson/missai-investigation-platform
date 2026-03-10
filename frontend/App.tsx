import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import LandingPage from "./pages/LandingPage";
import FeaturesPage from "./pages/FeaturesPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import PublicCasesPage from "./pages/PublicCasesPage";
import BlockchainPage from "./pages/BlockchainPage";
import PricingPage from "./pages/PricingPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import DashboardPage from "./pages/DashboardPage";
import InvestigationPage from "./pages/InvestigationPage";
import AgentFeedPage from "./pages/AgentFeedPage";
import LeadsPage from "./pages/LeadsPage";
import EvidencePage from "./pages/EvidencePage";
import CaseBlockchainPage from "./pages/CaseBlockchainPage";
import ContributorCasesPage from "./pages/ContributorCasesPage";
import ReportSightingPage from "./pages/ReportSightingPage";
import TokenWalletPage from "./pages/TokenWalletPage";
import FundraisingPage from "./pages/FundraisingPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div className="dark" style={{ background: "#0F1A14", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/cases" element={<PublicCasesPage />} />
            <Route path="/blockchain" element={<BlockchainPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/auth/signin" element={<SignInPage />} />
            <Route path="/auth/signup" element={<SignUpPage />} />
            <Route
              path="/app/dashboard"
              element={<ProtectedRoute><DashboardPage /></ProtectedRoute>}
            />
            <Route
              path="/app/investigation"
              element={<ProtectedRoute><InvestigationPage /></ProtectedRoute>}
            />
            <Route
              path="/app/investigation/agents"
              element={<ProtectedRoute><AgentFeedPage /></ProtectedRoute>}
            />
            <Route
              path="/app/investigation/leads"
              element={<ProtectedRoute><LeadsPage /></ProtectedRoute>}
            />
            <Route
              path="/app/investigation/evidence"
              element={<ProtectedRoute><EvidencePage /></ProtectedRoute>}
            />
            <Route
              path="/app/investigation/blockchain"
              element={<ProtectedRoute><CaseBlockchainPage /></ProtectedRoute>}
            />
            <Route
              path="/app/contribute/cases"
              element={<ProtectedRoute><ContributorCasesPage /></ProtectedRoute>}
            />
            <Route
              path="/app/contribute/report"
              element={<ProtectedRoute><ReportSightingPage /></ProtectedRoute>}
            />
            <Route
              path="/app/contribute/tokens"
              element={<ProtectedRoute><TokenWalletPage /></ProtectedRoute>}
            />
            <Route
              path="/app/fundraising"
              element={<ProtectedRoute><FundraisingPage /></ProtectedRoute>}
            />
            <Route
              path="/app/settings"
              element={<ProtectedRoute><SettingsPage /></ProtectedRoute>}
            />
            <Route
              path="/app/settings/profile"
              element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}
            />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </AuthProvider>
    </div>
  );
}
