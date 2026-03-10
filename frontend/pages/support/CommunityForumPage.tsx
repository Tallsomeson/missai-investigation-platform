import React from "react";
import Layout from "../../components/Layout";
import { MessageSquare, Users, TrendingUp, Search, PlusCircle, Filter } from "lucide-react";

const CommunityForumPage: React.FC = () => {
  const categories = [
    { name: "General Discussion", count: 124, icon: <MessageSquare className="w-5 h-5" />, color: "text-blue-400" },
    { name: "Success Stories", count: 85, icon: <TrendingUp className="w-5 h-5" />, color: "text-green-400" },
    { name: "Technical Support", count: 210, icon: <Users className="w-5 h-5" />, color: "text-purple-400" },
    { name: "Announcements", count: 42, icon: <TrendingUp className="w-5 h-5" />, color: "text-yellow-400" },
  ];

  const threads = [
    {
      id: 1,
      title: "How to use the Vision Agent effectively for low-res photos?",
      author: "investigator_alpha",
      replies: 15,
      views: 240,
      lastUpdate: "2h ago",
      category: "Technical Support",
    },
    {
      id: 2,
      title: "Found! A successful reunion in Nairobi thanks to Missai",
      author: "humanitarian_help",
      replies: 42,
      views: 1100,
      lastUpdate: "5h ago",
      category: "Success Stories",
    },
    {
      id: 3,
      title: "Welcome to the Missai Community - Read This First!",
      author: "missai_admin",
      replies: 0,
      views: 5600,
      lastUpdate: "1d ago",
      category: "Announcements",
    },
    {
      id: 4,
      title: "Suggesting new features for the Linguist Agent",
      author: "dev_community",
      replies: 8,
      views: 120,
      lastUpdate: "3d ago",
      category: "General Discussion",
    },
  ];

  return (
    <Layout>
      <div className="bg-[#0F1A14] min-h-screen pt-24 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Community Forum</h1>
              <p className="text-gray-400 text-lg max-w-2xl">
                Join our community of investigators, volunteers, and supporters. 
                Share experiences, ask for help, and contribute to our mission.
              </p>
            </div>
            <button className="flex items-center justify-center gap-2 bg-[#4ECDC4] hover:bg-[#3dbbb2] text-[#0F1A14] px-8 py-3 rounded-full font-bold transition-all self-start">
              <PlusCircle className="w-5 h-5" />
              New Discussion
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Categories */}
            <div className="lg:col-span-1">
              <div className="bg-[#1A2620] rounded-2xl p-6 border border-white/5 sticky top-28">
                <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#4ECDC4]" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((cat, idx) => (
                    <button 
                      key={idx}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className={cat.color}>{cat.icon}</span>
                        <span className="text-gray-300 group-hover:text-white transition-colors">{cat.name}</span>
                      </div>
                      <span className="text-xs bg-white/10 text-gray-400 px-2 py-1 rounded-full">{cat.count}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-white/5">
                  <h3 className="text-white font-bold mb-4">Active Contributors</h3>
                  <div className="flex -space-x-3 overflow-hidden">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div 
                        key={i} 
                        className="inline-block h-10 w-10 rounded-full ring-2 ring-[#1A2620] bg-[#2A3630] flex items-center justify-center text-xs font-bold text-[#4ECDC4]"
                      >
                        U{i}
                      </div>
                    ))}
                    <div className="inline-block h-10 w-10 rounded-full ring-2 ring-[#1A2620] bg-white/5 flex items-center justify-center text-xs font-bold text-gray-400">
                      +12
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {/* Search and Filters */}
              <div className="bg-[#1A2620] rounded-2xl p-4 border border-white/5 mb-6 flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    type="text" 
                    placeholder="Search discussions..." 
                    className="w-full bg-[#0F1A14] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#4ECDC4] transition-all"
                  />
                </div>
                <div className="flex gap-2">
                  <select className="bg-[#0F1A14] border border-white/10 rounded-xl py-3 px-4 text-gray-300 focus:outline-none focus:border-[#4ECDC4]">
                    <option>Latest</option>
                    <option>Top</option>
                    <option>Unanswered</option>
                  </select>
                </div>
              </div>

              {/* Thread List */}
              <div className="space-y-4">
                {threads.map((thread) => (
                  <div 
                    key={thread.id} 
                    className="bg-[#1A2620] hover:bg-[#223029] p-6 rounded-2xl border border-white/5 transition-all group cursor-pointer"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-bold px-2 py-1 rounded bg-[#0F1A14] text-[#4ECDC4] border border-[#4ECDC4]/20 uppercase">
                            {thread.category}
                          </span>
                          <span className="text-gray-500 text-sm">{thread.lastUpdate}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-[#4ECDC4] transition-colors mb-2">
                          {thread.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <span className="text-[#4ECDC4]">@{thread.author}</span>
                          <span>•</span>
                          <span>{thread.views} views</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-8 md:text-center shrink-0">
                        <div className="flex flex-col">
                          <span className="text-white font-bold">{thread.replies}</span>
                          <span className="text-xs text-gray-500 uppercase tracking-wider">Replies</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Placeholder */}
              <div className="mt-12 flex justify-center">
                <div className="flex items-center gap-2">
                  <button className="w-10 h-10 rounded-lg bg-[#1A2620] text-gray-400 flex items-center justify-center hover:bg-white/5 transition-all">1</button>
                  <button className="w-10 h-10 rounded-lg bg-white/5 text-white flex items-center justify-center hover:bg-white/10 transition-all">2</button>
                  <button className="w-10 h-10 rounded-lg bg-[#1A2620] text-gray-400 flex items-center justify-center hover:bg-white/5 transition-all">3</button>
                  <span className="text-gray-600 px-2">...</span>
                  <button className="w-10 h-10 rounded-lg bg-[#1A2620] text-gray-400 flex items-center justify-center hover:bg-white/5 transition-all">12</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CommunityForumPage;
