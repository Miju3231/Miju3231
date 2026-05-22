import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Search, ArrowRight, Filter, Zap, ChevronRight } from "lucide-react";
import { products, productCategories } from "@/data/products";
import SectionReveal from "@/components/common/SectionReveal";
import TiltCard from "@/components/common/TiltCard";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.title = "Products — Nanbang Technology Industrial Sewing Machines";
  }, []);

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = !search || p.model.toLowerCase().includes(search.toLowerCase()) || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-[#0A0E1A] pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid2" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#00CFCF" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid2)" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-sm mb-6">
            <Link href="/"><span className="hover:text-white/60 cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">Products</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Product Catalog</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              500+ Industrial<br />Sewing Machines
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              From high-speed overlock machines to precision computerized models — find the right machine for every application.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              <Filter className="w-4 h-4 text-gray-400 shrink-0" />
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  data-testid={`filter-${cat.toLowerCase()}`}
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
            <div className="relative shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="search"
                placeholder="Search model or name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="input-search"
                className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF] w-60"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-6 text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-900">{filtered.length}</span> products
        </div>
        <AnimatePresence mode="popLayout">
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" layout>
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
              >
                <TiltCard intensity={5}>
                  <div
                    className="bg-white rounded-2xl border border-gray-100 hover:border-[#00CFCF]/30 hover:shadow-xl transition-all overflow-hidden group cursor-pointer h-full"
                    data-testid={`card-product-${product.id}`}
                  >
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 aspect-[4/3] flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#00CFCF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative">
                        <div className="w-20 h-20 border-2 border-gray-200 group-hover:border-[#00CFCF]/40 rounded-xl flex items-center justify-center transition-colors">
                          <div className="w-10 h-10 border border-gray-300 rounded-lg" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-5 h-5 border border-[#00CFCF]/30 rounded-full" />
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#00CFCF] tracking-wide">{product.model}</span>
                        <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{product.category}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-3 leading-snug">{product.name}</h3>
                      <div className="space-y-1.5 mb-4">
                        <div className="flex items-center gap-2">
                          <Zap className="w-3 h-3 text-[#00CFCF]" />
                          <span className="text-xs text-gray-500">{product.speed}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-3 h-3 rounded-full border border-gray-300 mt-0.5 shrink-0" />
                          <span className="text-xs text-gray-500">{product.keySpec}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-3 h-3 rounded-full border border-gray-300 mt-0.5 shrink-0" />
                          <span className="text-xs text-gray-500">{product.application}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-3 border-t border-gray-50">
                        <button
                          className="flex-1 text-center text-xs font-semibold text-[#00CFCF] border border-[#00CFCF]/30 rounded-lg py-2 hover:bg-[#00CFCF] hover:text-white transition-colors"
                          data-testid={`button-view-${product.id}`}
                        >
                          View Details
                        </button>
                        <Link href="/contact">
                          <button
                            className="flex-1 text-center text-xs font-semibold bg-[#00CFCF] text-white rounded-lg py-2 hover:bg-[#00b8b8] transition-colors"
                            data-testid={`button-quote-${product.id}`}
                          >
                            Get Quote
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No products found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="bg-gray-50 border-t border-gray-100 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Can't find what you need?
            </h2>
            <p className="text-gray-500 mb-6">Our technical team can help configure a custom solution for your production line.</p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#00CFCF] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#00b8b8] transition-colors"
                data-testid="button-contact-products"
              >
                Contact Our Engineers <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </SectionReveal>
        </div>
      </div>
    </div>
  );
}
