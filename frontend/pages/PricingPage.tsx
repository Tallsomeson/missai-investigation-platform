import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { CheckCircle, Zap, HelpCircle, ArrowRight } from "lucide-react";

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

const FAQS = [
  { q: "Is it really free for families?", a: "Yes, forever. Our mission is to ensure that no family is ever charged to search for a missing loved one. The platform is supported by organizational partnerships and grants." },
  { q: "Which cryptocurrencies do you accept?", a: "We accept USDC, ETH, and BTC. All crypto payments are processed on-chain for maximum transparency, aligned with UNICEF Venture Fund standards." },
  { q: "How do NGO partnerships work?", a: "NGOs get advanced tools for managing multiple cases, custom agent configurations, and priority access to our verified search network." },
  { q: "Can we pay with traditional currency?", a: "Yes, we accept all major credit cards and bank transfers for organizational tiers." }
];

const PricingPage: React.FC = () => (
  <Layout>
    <div className="py-20 px-6" style={{ background: "#0F1A14", minHeight: "100vh" }}>
      <div className="max-w-6xl mx-auto space-y-24">
        <div className="text-center space-y-4">
          <h1
            className="text-5xl md:text-6xl font-bold"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            Transparent Pricing
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: "#D4CFC8" }}>
            Free for families. Powerful for professionals. Every dollar helps find missing persons.
          </p>
          <div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
            style={{ background: "rgba(78,205,196,0.1)", border: "1px solid rgba(78,205,196,0.3)", color: "#4ECDC4" }}
          >
            <Zap size={16} />
            On-Chain Payments: USDC, ETH, BTC Accepted
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="rounded-3xl p-8 flex flex-col gap-6 transition-all hover:scale-[1.02]"
              style={{
                background: "#1A3A2A",
                border: plan.highlight ? "2px solid #E8C547" : "1px solid #2A4A35",
              }}
            >
              {plan.highlight && (
                <div
                  className="text-[10px] font-bold text-center py-1.5 rounded-full uppercase tracking-widest"
                  style={{ background: "#E8C547", color: "#0F1A14" }}
                >
                  Recommended for Families
                </div>
              )}
              <div className="space-y-2">
                <h3
                  className="text-2xl font-bold"
                  style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
                >
                  {plan.name}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>
                  {plan.desc}
                </p>
              </div>
              <div className="flex items-baseline gap-1">
                <span
                  className="text-5xl font-bold"
                  style={{ color: plan.highlight ? "#E8C547" : "#F5F0E8" }}
                >
                  {plan.price}
                </span>
                <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#D4CFC8" }}>
                  {plan.period}
                </span>
              </div>
              <div className="h-px bg-[#2A4A35]"></div>
              <ul className="space-y-4 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm" style={{ color: "#D4CFC8" }}>
                    <CheckCircle size={16} style={{ color: "#4ECDC4", marginTop: 2, flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to={plan.href}
                className="block text-center py-4 rounded-xl font-bold transition-all"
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

        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Frequently Asked Questions</h2>
            <p style={{ color: "#D4CFC8" }}>Everything you need to know about our pricing and donation model.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
             {FAQS.map((faq) => (
               <div key={faq.q} className="p-8 rounded-3xl space-y-4" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                  <div className="flex items-center gap-3">
                    <HelpCircle size={20} className="text-[#E8C547]" />
                    <h4 className="font-bold text-white">{faq.q}</h4>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "#D4CFC8" }}>{faq.a}</p>
               </div>
             ))}
          </div>
        </div>

        <div className="p-12 rounded-[40px] text-center space-y-8" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
           <h2 className="text-4xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>Still have questions?</h2>
           <p className="text-lg max-w-2xl mx-auto" style={{ color: "#D4CFC8" }}>Our team is here to help you choose the right tier for your organization or answer any questions about the family experience.</p>
           <Link
            to="/support/contact"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            Contact Support
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  </Layout>
);

export default PricingPage;
