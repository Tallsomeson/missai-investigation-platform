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
import ReportCasePage from "./pages/ReportCasePage";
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

// New Pages
import OpenSourcePage from "./pages/OpenSourcePage";
import SuccessStoriesPage from "./pages/SuccessStoriesPage";
import GetInvolvedPage from "./pages/GetInvolvedPage";
import ResourcesHubPage from "./pages/ResourcesHubPage";
import PartnersHubPage from "./pages/PartnersHubPage";
import AboutPage from "./pages/AboutPage";
import SupportHubPage from "./pages/SupportHubPage";
import LegalHubPage from "./pages/LegalHubPage";

// Feature Sub-pages
import TrackerPage from "./pages/features/TrackerPage";
import VisionPage from "./pages/features/VisionPage";
import LinguistPage from "./pages/features/LinguistPage";
import WebCrawlerPage from "./pages/features/WebCrawlerPage";
import PatternRecognitionPage from "./pages/features/PatternRecognitionPage";
import IntelligencePage from "./pages/features/IntelligencePage";
import VerificationPage from "./pages/features/VerificationPage";

// Success Stories Sub-pages
import FamiliesStoriesPage from "./pages/success-stories/FamiliesStoriesPage";
import CaseStudiesPage from "./pages/success-stories/CaseStudiesPage";
import RegionalImpactPage from "./pages/success-stories/RegionalImpactPage";
import GlobalStatisticsPage from "./pages/success-stories/GlobalStatisticsPage";

// Get Involved Sub-pages
import ForFamiliesPage from "./pages/get-involved/ForFamiliesPage";
import ForVolunteersPage from "./pages/get-involved/ForVolunteersPage";
import ForOrganizationsPage from "./pages/get-involved/ForOrganizationsPage";
import ForDevelopersPage from "./pages/get-involved/ForDevelopersPage";

// Resources Sub-pages
import DocumentationPage from "./pages/resources/DocumentationPage";
import BlogPage from "./pages/resources/BlogPage";
import ResearchReportsPage from "./pages/resources/ResearchReportsPage";
import LearningCenterPage from "./pages/resources/LearningCenterPage";
import SupportResourcesPage from "./pages/resources/SupportResourcesPage";

// Partners Sub-pages
import NGOPartnersPage from "./pages/partners/NGOPartnersPage";
import LawEnforcementPartnersPage from "./pages/partners/LawEnforcementPartnersPage";
import TechnologyPartnersPage from "./pages/partners/TechnologyPartnersPage";
import AcademicPartnersPage from "./pages/partners/AcademicPartnersPage";
import JoinPartnershipPage from "./pages/partners/JoinPartnershipPage";

// About Sub-pages
import StoryPage from "./pages/about/StoryPage";
import MissionPage from "./pages/about/MissionPage";
import TeamPage from "./pages/about/TeamPage";
import ImpactSustainabilityPage from "./pages/about/ImpactSustainabilityPage";

// Support Sub-pages
import HelpCenterPage from "./pages/support/HelpCenterPage";
import ContactSupportPage from "./pages/support/ContactSupportPage";
import CommunityForumPage from "./pages/support/CommunityForumPage";
import ReportIssuePage from "./pages/support/ReportIssuePage";

// Legal Sub-pages
import TermsOfServicePage from "./pages/legal/TermsOfServicePage";
import PrivacyPolicyPage from "./pages/legal/PrivacyPolicyPage";
import SecurityCompliancePage from "./pages/legal/SecurityCompliancePage";
import EthicalAIFrameworkPage from "./pages/legal/EthicalAIFrameworkPage";
import ChildProtectionPolicyPage from "./pages/legal/ChildProtectionPolicyPage";
import OpenSourceLicensePage from "./pages/legal/OpenSourceLicensePage";

// Auth Sub-pages
import AccountVerificationPage from "./pages/auth/AccountVerificationPage";
import PasswordRecoveryPage from "./pages/auth/PasswordRecoveryPage";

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
            <Route path="/features/tracker" element={<TrackerPage />} />
            <Route path="/features/vision" element={<VisionPage />} />
            <Route path="/features/linguist" element={<LinguistPage />} />
            <Route path="/features/web-crawler" element={<WebCrawlerPage />} />
            <Route path="/features/pattern-recognition" element={<PatternRecognitionPage />} />
            <Route path="/features/intelligence" element={<IntelligencePage />} />
            <Route path="/features/verification" element={<VerificationPage />} />

            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/cases" element={<PublicCasesPage />} />
            <Route path="/blockchain" element={<BlockchainPage />} />
            <Route path="/open-source" element={<OpenSourcePage />} />
            <Route path="/pricing" element={<PricingPage />} />

            <Route path="/success-stories" element={<SuccessStoriesPage />} />
            <Route path="/success-stories/families" element={<FamiliesStoriesPage />} />
            <Route path="/success-stories/case-studies" element={<CaseStudiesPage />} />
            <Route path="/success-stories/regions" element={<RegionalImpactPage />} />
            <Route path="/success-stories/statistics" element={<GlobalStatisticsPage />} />

            <Route path="/get-involved" element={<GetInvolvedPage />} />
            <Route path="/get-involved/families" element={<ForFamiliesPage />} />
            <Route path="/get-involved/volunteers" element={<ForVolunteersPage />} />
            <Route path="/get-involved/organizations" element={<ForOrganizationsPage />} />
            <Route path="/get-involved/developers" element={<ForDevelopersPage />} />

            <Route path="/resources" element={<ResourcesHubPage />} />
            <Route path="/resources/docs" element={<DocumentationPage />} />
            <Route path="/resources/blog" element={<BlogPage />} />
            <Route path="/resources/reports" element={<ResearchReportsPage />} />
            <Route path="/resources/learning" element={<LearningCenterPage />} />
            <Route path="/resources/support" element={<SupportResourcesPage />} />

            <Route path="/partners" element={<PartnersHubPage />} />
            <Route path="/partners/ngos" element={<NGOPartnersPage />} />
            <Route path="/partners/law-enforcement" element={<LawEnforcementPartnersPage />} />
            <Route path="/partners/technology" element={<TechnologyPartnersPage />} />
            <Route path="/partners/academic" element={<AcademicPartnersPage />} />
            <Route path="/partners/join" element={<JoinPartnershipPage />} />

            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/story" element={<StoryPage />} />
            <Route path="/about/mission" element={<MissionPage />} />
            <Route path="/about/team" element={<TeamPage />} />
            <Route path="/about/impact" element={<ImpactSustainabilityPage />} />

            <Route path="/support" element={<SupportHubPage />} />
            <Route path="/support/help" element={<HelpCenterPage />} />
            <Route path="/support/contact" element={<ContactSupportPage />} />
            <Route path="/support/community" element={<CommunityForumPage />} />
            <Route path="/support/report" element={<ReportIssuePage />} />

            <Route path="/legal" element={<LegalHubPage />} />
            <Route path="/legal/terms" element={<TermsOfServicePage />} />
            <Route path="/legal/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/legal/security" element={<SecurityCompliancePage />} />
            <Route path="/legal/ethics" element={<EthicalAIFrameworkPage />} />
            <Route path="/legal/child-protection" element={<ChildProtectionPolicyPage />} />
            <Route path="/legal/open-source" element={<OpenSourceLicensePage />} />

            <Route path="/auth/signin" element={<SignInPage />} />
            <Route path="/auth/signup" element={<SignUpPage />} />
            <Route path="/auth/verify" element={<AccountVerificationPage />} />
            <Route path="/auth/reset" element={<PasswordRecoveryPage />} />
            <Route
              path="/app/dashboard"
              element={<ProtectedRoute><DashboardPage /></ProtectedRoute>}
            />
            <Route
              path="/app/report-case"
              element={<ProtectedRoute><ReportCasePage /></ProtectedRoute>}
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
