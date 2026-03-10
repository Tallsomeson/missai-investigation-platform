import React from "react";
import Layout from "../../components/Layout";
import { Heart, Quote, ArrowLeft, Calendar, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const TESTIMONIALS = [
  {
    family: "The Adeyemi Family",
    location: "Lagos, Nigeria",
    year: "2025",
    quote: "When our son went missing, we felt invisible. Missai gave us a voice and a global team of experts that never stopped searching. Seeing the investigation move forward in real-time gave us hope when we had none.",
    story: "Tobi was reunited with his parents 24 hours after the report was filed, thanks to a community sighting verified by our Vision agent."
  },
  {
    family: "The Müller Family",
    location: "Berlin, Germany",
    year: "2026",
    quote: "The transparency of the blockchain records gave us peace of mind. We knew exactly what steps were being taken and who was working on our case.",
    story: "A cross-border case that was resolved through coordination between our Tracker agent and local NGO partners."
  }
];

const FamiliesStoriesPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        <Link to="/success-stories" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Success Stories Hub
        </Link>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            Family Testimonials
          </h1>
          <p className="text-xl" style={{ color: "#D4CFC8" }}>
            Reunion stories and experiences shared by families who found their loved ones through Missai.
          </p>
        </div>

        <div className="space-y-12">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="p-10 rounded-[40px] bg-[#1A3A2A] border border-[#2A4A35] relative">
              <Quote size={48} className="absolute top-8 right-10 text-[#E8C547] opacity-20" />
              <div className="space-y-6">
                <p className="text-2xl italic leading-relaxed text-white" style={{ fontFamily: "DM Serif Display, serif" }}>
                  "{t.quote}"
                </p>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-[#E8C547]">{t.family}</h3>
                    <p className="text-sm text-[#D4CFC8] flex items-center gap-2">
                      <MapPin size={14} /> {t.location} • <Calendar size={14} /> {t.year}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#0F1A14] border border-[#2A4A35] max-w-sm">
                    <p className="text-xs text-[#D4CFC8] leading-relaxed"><strong>The Outcome:</strong> {t.story}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-12 rounded-[40px] text-center space-y-8 bg-[#0F1A14] border border-[#2A4A35]">
           <h2 className="text-3xl font-bold text-white">Share Your Story</h2>
           <p className="text-[#D4CFC8] max-w-xl mx-auto">Have you been reunited with a loved one through Missai? Your story can provide hope to thousands of families still searching.</p>
           <button className="px-10 py-4 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold text-lg transition-all hover:scale-105 flex items-center gap-2 mx-auto">
              <MessageCircle size={20} />
              Submit My Testimonial
           </button>
           <p className="text-[10px] text-[#D4CFC8] uppercase tracking-widest">Permission-based sharing only • Privacy protected</p>
        </div>
      </div>
    </Layout>
  );
};

export default FamiliesStoriesPage;
