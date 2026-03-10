import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { CheckCircle, Zap } from "lucide-react";

const PLANS = [
  {
    name: "Family",
    price: "Free",
    period: "Forever",
    desc: "For families of missing persons. No cost, ever.",
    highlight: true,
    features: [
      "Unlimited case reports",
      "Full 7-agent AI pipeline",
      "Real-time agent feed",
      "On-chain case record",
      "Community sightings",
      "Fundraising campaigns",
      "MISS token rewards",
      "Email notifications",
    ],
    cta: "Get Started Free",
    href: "/auth/signup",
  },
  {
    name: "Media / Journalist",
    price: "$499",
    period: "/month",
    desc: "For journalists and media organizations covering missing persons.",
    highlight: false,
    features: [
      "Everything in Family",
      "API access",
      "Bulk case export",
      "Advanced analytics",
      "Custom reports",
      "Priority support",
    ],
    cta: "Contact Sales",
    href: "/auth/signup",
  },
  {
    name: "NGO Partnership",
    price: "$999",
    period: "/month",
    desc: "For NGOs and humanitarian organizations.",
    highlight: false,
    features: [
      "Everything in Media",
      "Multi-case dashboard",
      "Team accounts (up to 20)",
      "Custom agent config",
      "Dedicated support",
      "SLA guarantee",
      "Training sessions",
    ],
    cta: "Contact Sales",
    href: "/auth/signup",
  },
  {
    name: "Law Enforcement Pro",
    price: "$2,999",
    period: "/month",
    desc: "For police departments and law enforcement agencies.",
    highlight: false,
    features: [
      "Everything in NGO",
      "Interpol I-24/7 integration",
      "Classified data handling",
      "Unlimited team accounts",
      "24/7 dedicated support",
      "On-premise option",
      "Custom API endpoints",
    ],
    cta: "Contact Sales",
    href: "/auth/signup",
  },
];

const PricingPage: React.FC = () => (
  <Layout>
    <div className="py-20 px-6" style={{ background: "#0F1A14", minHeight: "100vh" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h1
            className="text-5xl font-bold"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            Pricing
          </h1>
          <p className="text-lg" style={{ color: "#D4CFC8" }}>
            Free for families. Powerful for professionals.
          </p>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
            style={{ background: "rgba(78,205,196,0.1)", border: "1px solid rgba(78,205,196,0.3)", color: "#4ECDC4" }}
          >
            <Zap size={14} />
            Crypto payments accepted (USDC, ETH, BTC)
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="rounded-2xl p-6 flex flex-col gap-4"
              style={{
                background: "#1A3A2A",
                border: plan.highlight ? "2px solid #E8C547" : "1px solid #2A4A35",
              }}
            >
              {plan.highlight && (
                <div
                  className="text-xs font-bold text-center py-1 rounded-full"
                  style={{ background: "#E8C547", color: "#0F1A14" }}
                >
                  RECOMMENDED FOR FAMILIES
                </div>
              )}
              <div>
                <h3
                  className="text-xl font-bold"
                  style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
                >
                  {plan.name}
                </h3>
                <p className="text-sm mt-1" style={{ color: "#D4CFC8" }}>
                  {plan.desc}
                </p>
              </div>
              <div className="flex items-baseline gap-1">
                <span
                  className="text-4xl font-bold"
                  style={{ color: plan.highlight ? "#E8C547" : "#F5F0E8" }}
                >
                  {plan.price}
                </span>
                <span className="text-sm" style={{ color: "#D4CFC8" }}>
                  {plan.period}
                </span>
              </div>
              <ul className="space-y-2 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm" style={{ color: "#D4CFC8" }}>
                    <CheckCircle size={14} style={{ color: "#4ECDC4", marginTop: 2, flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to={plan.href}
                className="block text-center py-3 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: plan.highlight ? "#E8C547" : "#0F1A14",
                  color: plan.highlight ? "#0F1A14" : "#E8C547",
                  border: plan.highlight ? "none" : "1px solid #E8C547",
                }}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  </Layout>
);

export default PricingPage;
