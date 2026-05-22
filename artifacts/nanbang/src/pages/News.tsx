import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, ArrowRight, Calendar, Tag } from "lucide-react";
import SectionReveal from "@/components/common/SectionReveal";
import { newsArticles } from "@/data/company";

const categories = ["All", "Company News", "Product Launch", "Exhibition", "Technology", "Industry"];

export default function News() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    document.title = "News — Nanbang Technology";
  }, []);

  const filtered = newsArticles.filter((a) => activeCategory === "All" || a.category === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#0A0E1A] pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_rgba(0,207,207,0.07)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-sm mb-6">
            <Link href="/"><span className="hover:text-white/60 cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">News</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Latest Updates</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              News &<br />Announcements
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              Product launches, exhibition coverage, company milestones, and industry insights from Nanbang Technology.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            <Tag className="w-4 h-4 text-gray-400 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-news-${cat.toLowerCase().replace(/ /g, "-")}`}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-[#00CFCF] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Article */}
          {filtered[0] && activeCategory === "All" && (
            <SectionReveal className="mb-12">
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-[#0A0E1A] rounded-2xl overflow-hidden cursor-pointer group"
                data-testid="card-news-featured"
              >
                <div className="grid md:grid-cols-2">
                  <div className="aspect-video md:aspect-auto bg-gradient-to-br from-[#0d1a2e] to-[#00CFCF]/10 flex items-center justify-center border-r border-white/5">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-[#00CFCF]/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                        <ArrowRight className="w-8 h-8 text-[#00CFCF]" />
                      </div>
                      <p className="text-white/20 text-xs tracking-widest uppercase">Featured</p>
                    </div>
                  </div>
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-[10px] font-semibold text-[#00CFCF] bg-[#00CFCF]/10 px-2 py-1 rounded-full uppercase tracking-wide">{newsArticles[0].category}</span>
                      <span className="text-white/30 text-xs">{newsArticles[0].date}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight group-hover:text-[#00CFCF] transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {newsArticles[0].title}
                    </h2>
                    <p className="text-white/40 text-sm leading-relaxed mb-6">
                      Nanbang participated in CISMA 2024, China's premier textile machinery exhibition in Shanghai, recording record order intake and strong interest from European and Asian buyers.
                    </p>
                    <div className="flex items-center gap-2 text-[#00CFCF] text-sm font-medium group-hover:gap-3 transition-all">
                      Read Full Story <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </SectionReveal>
          )}

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.slice(activeCategory === "All" ? 1 : 0).map((article, i) => (
              <SectionReveal key={article.id} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#00CFCF]/20 hover:shadow-xl transition-all cursor-pointer group"
                  data-testid={`card-news-${article.id}`}
                >
                  <div className="h-1.5 bg-gradient-to-r from-[#00CFCF] to-blue-500" />
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-semibold text-[#00CFCF] bg-cyan-50 px-2 py-0.5 rounded-full uppercase tracking-wide">{article.category}</span>
                    </div>
                    <h3 className="text-gray-900 font-bold text-sm leading-snug mb-3 group-hover:text-[#00CFCF] transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {article.title}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed mb-4 line-clamp-2">
                      Stay updated on the latest developments from Nanbang Technology, including product launches, industry events, and company milestones.
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <Calendar className="w-3 h-3" />
                        {article.date}
                      </div>
                      <div className="flex items-center gap-1 text-[#00CFCF] text-xs font-medium">
                        Read More <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <p>No articles in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-xl mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Stay Updated</h2>
            <p className="text-gray-500 mb-6 text-sm">Subscribe to our newsletter for product launches, exhibition invitations, and industry news.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                data-testid="input-newsletter"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF]"
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#00CFCF] text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-[#00b8b8] transition-colors shrink-0"
                data-testid="button-subscribe"
              >
                Subscribe
              </motion.button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
