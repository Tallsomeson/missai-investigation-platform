import React, { useState } from "react";
import Layout from "../../components/Layout";
import { MessageCircle, Mail, Phone, Globe, ArrowLeft, Send, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const ContactSupportPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout>
      <div className="py-20 px-6 max-w-5xl mx-auto space-y-16">
        <Link to="/support" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Support Hub
        </Link>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
                Get in Touch
              </h1>
              <p className="text-xl" style={{ color: "#D4CFC8" }}>
                Our global support team is available 24/7 to assist families and partners in 103 languages.
              </p>
            </div>

            <div className="space-y-6">
               {[
                 { title: "24/7 Live Chat", icon: MessageCircle, desc: "Speak with a support agent instantly from anywhere in the world." },
                 { title: "Email Support", icon: Mail, desc: "For general inquiries and technical assistance: support@missai.org" },
                 { title: "Crisis Hotline", icon: Phone, desc: "Priority assistance for active investigations and emergencies." }
               ].map(item => (
                 <div key={item.title} className="flex gap-4 p-4 rounded-2xl bg-[#1A3A2A]/50 border border-[#2A4A35]">
                    <div className="p-3 rounded-xl bg-[#E8C547]/10 h-fit">
                       <item.icon size={20} className="text-[#E8C547]" />
                    </div>
                    <div>
                       <h4 className="font-bold text-white">{item.title}</h4>
                       <p className="text-xs text-[#D4CFC8]">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="p-8 rounded-3xl bg-[#0F1A14] border border-[#2A4A35] space-y-4">
               <div className="flex items-center gap-3">
                  <Globe size={20} className="text-[#4ECDC4]" />
                  <h4 className="font-bold text-white">Language Justice</h4>
               </div>
               <p className="text-xs text-[#D4CFC8] leading-relaxed">
                  We route your request to regional support hubs to ensure you can communicate in your preferred language.
               </p>
            </div>
          </div>

          <div className="p-8 rounded-[40px] bg-[#1A3A2A] border border-[#2A4A35] relative overflow-hidden">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in">
                <div className="w-20 h-20 rounded-full bg-[#4ECDC4]/10 flex items-center justify-center">
                  <CheckCircle size={48} className="text-[#4ECDC4]" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Received</h3>
                <p style={{ color: "#D4CFC8" }}>A support agent will respond to your request shortly.</p>
                <button onClick={() => setSubmitted(false)} className="text-sm font-bold text-[#E8C547]">Send another message</button>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">Full Name</label>
                  <input required className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547]" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">Email Address</label>
                  <input required type="email" className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547]" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">Issue Type</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547]">
                    <option>Technical Support</option>
                    <option>Account Access</option>
                    <option>Partnership Inquiry</option>
                    <option>Report a Privacy Issue</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#D4CFC8]">Message</label>
                  <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547] resize-none" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02]">
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactSupportPage;
