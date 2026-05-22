import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, Target, Eye, Users, Award } from "lucide-react";
import SectionReveal from "@/components/common/SectionReveal";
import TiltCard from "@/components/common/TiltCard";
import AnimatedCounter from "@/components/common/AnimatedCounter";

const leadership = [
  { name: "Zhang Wei", role: "Chief Executive Officer", desc: "25 years in industrial manufacturing leadership." },
  { name: "Li Jiaming", role: "Chief Technology Officer", desc: "Led R&D for over 150 patents in servo control systems." },
  { name: "Wang Fang", role: "VP Global Sales", desc: "Built Nanbang's distribution network across 80+ countries." },
];

export default function About() {
  useEffect(() => {
    document.title = "About Us — Nanbang Technology";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-[#0A0E1A] pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,207,207,0.08)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-sm mb-6">
            <Link href="/"><span className="hover:text-white/60 cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">About</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              30 Years of<br />Manufacturing Excellence
            </h1>
            <p className="text-white/50 text-lg max-w-2xl leading-relaxed">
              From a small workshop in Ruian City to a global industrial sewing machine leader — Nanbang's journey is one of precision, persistence, and pride.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: 1993, suffix: "", label: "Year Founded" },
            { value: 80, suffix: "+", label: "Countries Served" },
            { value: 1200, suffix: "+", label: "Employees" },
            { value: 200, suffix: "+", label: "Patents Held" },
          ].map((s, i) => (
            <SectionReveal key={i} delay={i * 0.1} className="text-center">
              <div className="text-4xl font-bold text-[#00CFCF] mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Company Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal direction="left">
              <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Our Origins</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Born in the Sewing Capital of China
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Founded in 1993 in Ruian City, Zhejiang Province — recognized globally as the "Sewing Machine Capital of China" — Zhejiang Nanbang Technology Co., Ltd. began as a precision manufacturing workshop driven by a single conviction: that Chinese-made industrial sewing machines could meet and exceed global standards.</p>
                <p>Over three decades, that conviction became reality. Today, Nanbang operates a 120,000 sq.m manufacturing campus with 50+ production lines, serving over 5,000 garment factories across 80+ countries — from the mills of Bangladesh to the fashion ateliers of Italy.</p>
                <p>Our machines run in some of the world's most demanding production environments, building trust one stitch at a time.</p>
              </div>
            </SectionReveal>
            <SectionReveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { bg: "from-[#0A0E1A] to-[#0d1a2e]", label: "Headquarters, Ruian City" },
                  { bg: "from-cyan-900 to-cyan-800", label: "Main Assembly Hall" },
                  { bg: "from-slate-800 to-slate-700", label: "R&D Laboratory" },
                  { bg: "from-blue-900 to-blue-800", label: "International Showroom" },
                ].map((item, i) => (
                  <div key={i} className={`aspect-square rounded-2xl bg-gradient-to-br ${item.bg} flex items-end p-3`}>
                    <span className="text-white/50 text-xs">{item.label}</span>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Eye,
                title: "Our Vision",
                content: "To be the world's most trusted industrial sewing machine brand — chosen by the most demanding garment manufacturers for our precision, reliability, and service.",
              },
              {
                icon: Target,
                title: "Our Mission",
                content: "Delivering precision engineering that empowers garment manufacturers globally to achieve greater productivity, lower downtime, and higher quality output.",
              },
            ].map((item, i) => (
              <SectionReveal key={i} delay={i * 0.15}>
                <TiltCard>
                  <div className="bg-white rounded-2xl p-8 border border-gray-100 h-full">
                    <div className="w-12 h-12 bg-[#00CFCF]/10 rounded-2xl flex items-center justify-center mb-5">
                      <item.icon className="w-6 h-6 text-[#00CFCF]" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.content}</p>
                  </div>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-14">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Leadership</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Our Executive Team</h2>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((person, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <TiltCard>
                  <div className="text-center bg-white border border-gray-100 rounded-2xl p-8 hover:border-[#00CFCF]/20 hover:shadow-lg transition-all">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 mx-auto mb-4 flex items-center justify-center">
                      <Users className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{person.name}</h3>
                    <div className="text-[#00CFCF] text-sm font-medium mb-3">{person.role}</div>
                    <p className="text-gray-500 text-sm leading-relaxed">{person.desc}</p>
                  </div>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-[#0A0E1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Recognition</span>
            <h2 className="text-4xl font-bold text-white mt-3 mb-12" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Awards & Recognition</h2>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              "National High-Tech Enterprise",
              "Zhejiang Famous Brand",
              "ISO 9001:2015 Certified",
              "China Top 10 Sewing Machine Brand",
            ].map((award, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                  <Award className="w-8 h-8 text-[#00CFCF] mx-auto mb-3" />
                  <p className="text-white/70 text-sm">{award}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
