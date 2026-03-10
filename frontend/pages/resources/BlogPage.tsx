import React from "react";
import Layout from "../../components/Layout";
import { Book, Calendar, User, ArrowLeft, Search, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const POSTS = [
  {
    id: "blog-01",
    title: "Scaling Global Search with 7-Agent AI",
    excerpt: "How our recursive agent coordination framework is changing the speed of missing person investigations.",
    date: "March 5, 2026",
    author: "Dr. Amara Okafor",
    category: "Technical"
  },
  {
    id: "blog-02",
    title: "The Ethics of Facial Recognition in Humanitarian Work",
    excerpt: "Balancing the power of Vision agents with the absolute necessity of survivor privacy and data protection.",
    date: "Feb 28, 2026",
    author: "Sarah Jenkins",
    category: "Advocacy"
  },
  {
    id: "blog-03",
    title: "MISS Token: Incentivizing a Global Search Network",
    excerpt: "How on-chain rewards are driving verified sightings and community engagement in high-risk regions.",
    date: "Feb 15, 2026",
    author: "Chen Wei",
    category: "Blockchain"
  }
];

const BlogPage: React.FC = () => {
  return (
    <Layout>
      <div className="py-20 px-6 max-w-6xl mx-auto space-y-16">
        <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: "#E8C547" }}>
          <ArrowLeft size={16} />
          Back to Resources Hub
        </Link>

        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
              Blog
            </h1>
            <p className="text-xl max-w-2xl" style={{ color: "#D4CFC8" }}>
              Thought leadership, technical deep dives, and impact stories from the Missai team.
            </p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {["All", "Advocacy", "Technical", "Impact", "Blockchain"].map(cat => (
              <button key={cat} className="px-4 py-2 rounded-xl text-xs font-bold border border-[#2A4A35] text-[#D4CFC8] hover:border-[#E8C547] hover:text-white transition-all whitespace-nowrap">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((post) => (
            <div key={post.id} className="p-8 rounded-[32px] space-y-6 bg-[#1A3A2A] border border-[#2A4A35] flex flex-col transition-all hover:scale-[1.02]">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8C547] bg-[#E8C547]/10 px-2 py-1 rounded-full">{post.category}</span>
                <span className="text-[10px] font-bold text-[#D4CFC8] flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
              </div>
              <div className="space-y-2 flex-1">
                <h3 className="text-2xl font-bold text-white leading-tight" style={{ fontFamily: "DM Serif Display, serif" }}>{post.title}</h3>
                <p className="text-sm text-[#D4CFC8] leading-relaxed line-clamp-3">{post.excerpt}</p>
              </div>
              <div className="h-px bg-[#2A4A35]"></div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#D4CFC8] flex items-center gap-1"><User size={12} /> {post.author}</span>
                <button className="text-xs font-bold text-white flex items-center gap-1 group">
                  Read More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-12 rounded-[40px] text-center space-y-6" style={{ background: "linear-gradient(135deg, #1A3A2A 0%, #0F1A14 100%)", border: "1px solid #2A4A35" }}>
           <h2 className="text-3xl font-bold text-white">Subscribe for Updates</h2>
           <p className="text-[#D4CFC8] max-w-xl mx-auto">Get the latest platform updates, success stories, and technical research delivered to your inbox.</p>
           <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="email@address.com" className="flex-1 px-6 py-3 rounded-xl bg-[#0F1A14] border border-[#2A4A35] text-white outline-none focus:border-[#E8C547]" />
              <button className="px-8 py-3 rounded-xl bg-[#E8C547] text-[#0F1A14] font-bold">Subscribe</button>
           </form>
        </div>
      </div>
    </Layout>
  );
};

export default BlogPage;
