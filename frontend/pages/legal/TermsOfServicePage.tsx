import React from "react";
import Layout from "../../components/Layout";
import { FileText, Scale, Shield, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const TermsOfServicePage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-12">
        <Link to="/legal" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Legal Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Terms of Service
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Last Updated: March 10, 2026
          </p>
        </div>

        <div className="space-y-8 text-[#D4CFC8] leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Missai platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">2. Use License</h2>
            <p>
              Missai is a Digital Public Good. While the software is open-source under the MIT license, your use of the hosted platform is subject to the following conditions:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>You must not use the platform for any illegal or unauthorized purpose.</li>
              <li>You must not attempt to de-anonymize protected survivor data.</li>
              <li>You must not submit false or misleading missing person reports.</li>
              <li>You must respect the privacy of all community contributors.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">3. User Conduct</h2>
            <p>
              Users are expected to act in good faith. Any attempt to abuse the MISS token reward system through false sighting reports will result in immediate account termination and permanent blacklisting from the network.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">4. Disclaimer</h2>
            <p>
              The materials on Missai's platform are provided on an 'as is' basis. While we strive for 100% accuracy in our AI agent findings, Missai makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability or fitness for a particular purpose.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">5. Limitations</h2>
            <p>
              In no event shall Missai or its partners be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Missai's platform.
            </p>
          </section>
        </div>

        <div className="p-8 rounded-3xl bg-[#1A3A2A] border border-[#2A4A35] flex items-center gap-6">
          <Scale size={32} className="text-[#E8C547] shrink-0" />
          <div>
            <h4 className="font-bold text-white">Legal Questions?</h4>
            <p className="text-sm" style={{ color: "#D4CFC8" }}>For formal inquiries, please contact our legal team at legal@missai.org</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TermsOfServicePage;
