import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Play, ChevronDown, Zap, Globe, Award, Shield, Cpu, Factory, CheckCircle } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import TiltCard from "@/components/common/TiltCard";
import SectionReveal from "@/components/common/SectionReveal";
import { companyStats, timeline, certifications, newsArticles } from "@/data/company";

const productCategories = [
  { name: "Overlock / Serger", desc: "High-speed 3/4/5-thread overlock machines for knitwear & T-shirts", icon: "⚙", models: "47 Models" },
  { name: "Flatlock / Interlock", desc: "Cylinder and flatbed variants for sportswear seams and waistbands", icon: "⚙", models: "32 Models" },
  { name: "Chainstitch", desc: "Single and double needle chainstitch for premium seam quality", icon: "⚙", models: "18 Models" },
  { name: "Buttonhole", desc: "Electronic automatic buttonhole machines for shirts, jackets, trousers", icon: "⚙", models: "24 Models" },
  { name: "Button Sewing", desc: "2/4 hole electronic button attachment for uniforms & dress shirts", icon: "⚙", models: "15 Models" },
  { name: "Bar Tack", desc: "Reinforcement stitching for jeans, bags, and workwear stress points", icon: "⚙", models: "12 Models" },
  { name: "Straight Stitch", desc: "Single & double needle lockstitch for all fabric weights", icon: "⚙", models: "38 Models" },
  { name: "Special Purpose", desc: "Pocket setters, sleeve setters, waistband machines and custom solutions", icon: "⚙", models: "56 Models" },
];

const statIcons = [Factory, Award, Globe, Zap, Cpu, Shield];

const galleryItems = [
  { label: "Production Floor", color: "from-slate-900 to-slate-700" },
  { label: "Quality Control Lab", color: "from-cyan-900 to-cyan-700" },
  { label: "R&D Center", color: "from-blue-900 to-blue-700" },
  { label: "Warehouse", color: "from-gray-900 to-gray-700" },
  { label: "Testing Facility", color: "from-zinc-900 to-zinc-700" },
  { label: "Showroom", color: "from-slate-800 to-slate-600" },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Nanbang Technology — Industrial Sewing Machine Manufacturer";
    const meta = document.querySelector("meta[name='description']");
    if (meta) meta.setAttribute("content", "Zhejiang Nanbang Technology Co., Ltd. — world-leading industrial sewing machine manufacturer. 30+ years, 80+ countries, 500+ models.");
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-word", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        delay: 0.3,
      });
      gsap.from(".hero-sub", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.9,
        ease: "power3.out",
      });
      gsap.from(".hero-cta", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 1.1,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from(".hero-scroll", {
        opacity: 0,
        y: 10,
        duration: 0.6,
        delay: 1.6,
        ease: "power2.out",
      });

      if (heroRef.current) {
        gsap.to(".hero-bg", {
          yPercent: 25,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden bg-[#0A0E1A]">
        <div className="hero-bg absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0E1A] via-[#0d1a2e] to-[#0A0E1A]" />
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00CFCF" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00CFCF]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="absolute top-12 right-8 md:right-16 opacity-20">
          <svg width="280" height="280" viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="140" cy="140" r="120" stroke="#00CFCF" strokeWidth="1" strokeDasharray="8 4" />
            <circle cx="140" cy="140" r="80" stroke="#00CFCF" strokeWidth="0.5" />
            <circle cx="140" cy="140" r="40" stroke="#00CFCF" strokeWidth="1" />
            <circle cx="140" cy="140" r="8" fill="#00CFCF" />
            <line x1="140" y1="20" x2="140" y2="260" stroke="#00CFCF" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="20" y1="140" x2="260" y2="140" stroke="#00CFCF" strokeWidth="0.5" strokeDasharray="4 4" />
            <rect x="120" y="120" width="40" height="40" stroke="#00CFCF" strokeWidth="1" />
            <rect x="100" y="100" width="80" height="80" stroke="#00CFCF" strokeWidth="0.3" />
          </svg>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#00CFCF]/10 border border-[#00CFCF]/20 rounded-full px-4 py-1.5 mb-8"
          >
            <div className="w-1.5 h-1.5 bg-[#00CFCF] rounded-full animate-pulse" />
            <span className="text-[#00CFCF] text-xs font-semibold tracking-widest uppercase">Industrial Sewing Machine Leader</span>
          </motion.div>

          <div className="overflow-hidden mb-4" ref={heroTextRef}>
            <div className="flex flex-wrap justify-center gap-x-4">
              {["Precision", "in", "Every", "Stitch."].map((word, i) => (
                <span
                  key={i}
                  className="hero-word block text-5xl sm:text-7xl md:text-8xl font-bold text-white leading-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {word === "Every" ? <span className="text-[#00CFCF]">{word}</span> : word}
                </span>
              ))}
            </div>
          </div>

          <p className="hero-sub text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Zhejiang Nanbang Technology — engineering excellence since 1993. Trusted by garment factories across 80+ countries.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="hero-cta flex items-center gap-2 bg-[#00CFCF] text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-[#00b8b8] transition-colors shadow-lg shadow-[#00CFCF]/20"
                data-testid="button-hero-products"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="hero-cta flex items-center gap-2 border border-white/20 text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-white/5 transition-colors"
              data-testid="button-hero-tour"
            >
              <Play className="w-4 h-4 fill-current" /> Factory Tour
            </motion.button>
          </div>
        </div>

        <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {companyStats.map((stat, i) => {
              const Icon = statIcons[i] || Zap;
              return (
                <SectionReveal key={i} delay={i * 0.08} className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="w-10 h-10 bg-cyan-50 rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#00CFCF]" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs text-gray-500 leading-snug">{stat.label}</p>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Product Range</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              500+ Models Across<br />Every Category
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {productCategories.map((cat, i) => (
              <SectionReveal key={i} delay={i * 0.07}>
                <TiltCard intensity={6}>
                  <Link href="/products">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="group bg-[#0A0E1A] rounded-2xl p-6 cursor-pointer border border-white/5 hover:border-[#00CFCF]/30 transition-colors h-full"
                      data-testid={`card-category-${i}`}
                    >
                      <div className="w-10 h-10 bg-[#00CFCF]/10 rounded-xl flex items-center justify-center mb-4">
                        <div className="w-5 h-5 border-2 border-[#00CFCF] rounded-sm" />
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold text-sm">{cat.name}</h3>
                        <span className="text-[10px] text-[#00CFCF] bg-[#00CFCF]/10 px-2 py-0.5 rounded-full">{cat.models}</span>
                      </div>
                      <p className="text-white/40 text-xs leading-relaxed mb-4">{cat.desc}</p>
                      <div className="flex items-center gap-1 text-[#00CFCF] text-xs font-medium group-hover:gap-2 transition-all">
                        View Models <ArrowRight className="w-3 h-3" />
                      </div>
                    </motion.div>
                  </Link>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="py-24 bg-[#0A0E1A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#00CFCF" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-white/5">
                  <div className="text-center">
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="w-16 h-16 bg-gradient-to-br from-[#00CFCF]/20 to-[#00CFCF]/5 rounded-lg border border-[#00CFCF]/10 flex items-center justify-center">
                          <div className="w-8 h-8 border border-[#00CFCF]/30 rounded-sm" />
                        </div>
                      ))}
                    </div>
                    <p className="text-white/20 text-sm tracking-widest uppercase">Manufacturing Floor</p>
                  </div>
                </div>
                <div className="absolute -bottom-5 -right-5 bg-[#00CFCF] rounded-2xl p-5 shadow-xl shadow-[#00CFCF]/20">
                  <div className="text-white font-bold text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    120,000
                  </div>
                  <div className="text-white/70 text-xs">sq.m Production Base</div>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal direction="right">
              <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Manufacturing</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Built to the<br />Highest Standard
              </h2>
              <p className="text-white/50 mb-8 leading-relaxed">
                Our 120,000 sq.m manufacturing base houses over 50 production lines staffed by 1,200+ skilled engineers and technicians — delivering machines with six-stage quality control.
              </p>
              <div className="space-y-4">
                {[
                  "120,000 sq.m Manufacturing Base",
                  "1,200+ Skilled Employees",
                  "50+ Production Lines",
                  "ISO 9001:2015 Certified",
                  "6-Stage Quality Control",
                  "24-Hour Technical Support",
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-4 h-4 text-[#00CFCF] shrink-0" />
                    <span className="text-white/70 text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
              <Link href="/manufacturing">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-8 flex items-center gap-2 bg-[#00CFCF] text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-[#00b8b8] transition-colors"
                  data-testid="button-manufacturing"
                >
                  Explore Manufacturing <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Innovation</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Technology That<br />Sets the Standard
            </h2>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                title: "Advanced R&D Center",
                desc: "200+ engineers working on next-generation sewing technology, with 200+ active patents in servo motors, electronic control, and precision mechanics.",
                stat: "200+",
                statLabel: "Engineers",
              },
              {
                icon: Zap,
                title: "Electronic Control Systems",
                desc: "Proprietary servo-motor technology delivering precise stitch control, programmable patterns, and automatic thread tension — at speeds up to 8,500 SPM.",
                stat: "8,500",
                statLabel: "SPM Max Speed",
              },
              {
                icon: Shield,
                title: "Energy-Efficient Design",
                desc: "Our direct-drive servo machines consume 30% less power than traditional clutch motors while delivering superior torque at lower noise levels.",
                stat: "30%",
                statLabel: "Energy Savings",
              },
            ].map((item, i) => (
              <SectionReveal key={i} delay={i * 0.12}>
                <TiltCard>
                  <div className="bg-gray-50 rounded-2xl p-8 h-full border border-gray-100 hover:border-[#00CFCF]/30 transition-colors">
                    <div className="w-12 h-12 bg-[#00CFCF]/10 rounded-2xl flex items-center justify-center mb-6">
                      <item.icon className="w-6 h-6 text-[#00CFCF]" />
                    </div>
                    <h3 className="text-gray-900 font-bold text-lg mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">{item.desc}</p>
                    <div className="border-t border-gray-100 pt-4">
                      <div className="text-2xl font-bold text-[#00CFCF]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.stat}</div>
                      <div className="text-xs text-gray-400">{item.statLabel}</div>
                    </div>
                  </div>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Global Export Map */}
      <section className="py-24 bg-[#0A0E1A] relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <SectionReveal>
              <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Global Reach</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Trusted by Factories<br />in 80+ Countries
              </h2>
            </SectionReveal>
          </div>
          <div className="relative mb-12">
            <div className="aspect-[2/1] max-w-4xl mx-auto bg-[#0d1a2e] rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 800 400" className="w-full h-full opacity-70" xmlns="http://www.w3.org/2000/svg">
                <rect width="800" height="400" fill="#0d1a2e" />
                {[
                  [400, 150], [150, 130], [160, 200], [220, 250], [350, 100],
                  [480, 160], [550, 140], [600, 130], [620, 200], [580, 250],
                  [480, 280], [300, 280], [200, 300], [680, 160], [700, 200],
                ].map(([cx, cy], i) => (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r="3" fill="#00CFCF" opacity="0.8" />
                    <circle cx={cx} cy={cy} r="8" fill="none" stroke="#00CFCF" strokeWidth="1" opacity="0.3">
                      <animate attributeName="r" from="4" to="16" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.5" to="0" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
                    </circle>
                  </g>
                ))}
                <text x="400" y="380" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="Inter">
                  Global Distribution Network — 80+ Countries
                </text>
              </svg>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {["Europe", "North America", "South America", "Southeast Asia", "Middle East", "Africa"].map((region, i) => (
              <SectionReveal key={region} delay={i * 0.08}>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white/60">
                  <div className="w-1.5 h-1.5 bg-[#00CFCF] rounded-full" />
                  {region}
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Our History</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Three Decades of<br />Manufacturing Excellence
            </h2>
          </SectionReveal>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gray-100" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <SectionReveal key={i} delay={i * 0.06}>
                  <div className={`flex items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`md:w-1/2 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-gray-50 rounded-xl px-6 py-4 inline-block border border-gray-100">
                        <div className="text-[#00CFCF] font-bold text-xl mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.year}</div>
                        <div className="text-gray-700 text-sm">{item.event}</div>
                      </div>
                    </div>
                    <div className="hidden md:flex w-4 h-4 rounded-full bg-[#00CFCF] border-4 border-white shadow-sm shrink-0 z-10" />
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-12">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Quality Assurance</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Internationally Certified
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {certifications.map((cert, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <TiltCard>
                  <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-[#00CFCF]/30 hover:shadow-lg transition-all">
                    <div className="w-14 h-14 mx-auto bg-[#00CFCF]/10 rounded-2xl flex items-center justify-center mb-4">
                      <Award className="w-7 h-7 text-[#00CFCF]" />
                    </div>
                    <div className="font-bold text-gray-900 text-sm mb-1">{cert.name}</div>
                    <div className="text-gray-400 text-xs">{cert.desc}</div>
                  </div>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-12">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Inside Nanbang</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Our Facilities
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems.map((item, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br ${item.color} flex items-end p-4 cursor-pointer group`}
                  data-testid={`gallery-item-${i}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="relative">
                    <div className="w-6 h-0.5 bg-[#00CFCF] mb-2 group-hover:w-10 transition-all" />
                    <span className="text-white font-semibold text-sm">{item.label}</span>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <SectionReveal>
              <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Latest Updates</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>News Center</h2>
            </SectionReveal>
            <Link href="/news">
              <motion.button
                whileHover={{ scale: 1.03 }}
                className="hidden md:flex items-center gap-2 text-[#00CFCF] font-semibold text-sm"
                data-testid="button-view-all-news"
              >
                View All <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {newsArticles.slice(0, 3).map((article, i) => (
              <SectionReveal key={article.id} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#00CFCF]/20 hover:shadow-xl transition-all cursor-pointer group"
                  data-testid={`card-news-${article.id}`}
                >
                  <div className="h-1.5 bg-gradient-to-r from-[#00CFCF] to-blue-500" />
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] font-semibold text-[#00CFCF] bg-cyan-50 px-2 py-0.5 rounded-full uppercase tracking-wide">{article.category}</span>
                      <span className="text-xs text-gray-400">{article.date}</span>
                    </div>
                    <h3 className="text-gray-900 font-semibold text-sm leading-snug mb-4 group-hover:text-[#00CFCF] transition-colors">{article.title}</h3>
                    <div className="flex items-center gap-1 text-[#00CFCF] text-xs font-medium">
                      Read More <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-[#0A0E1A] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00CFCF]/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00CFCF]/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,207,207,0.07)_0%,_transparent_70%)]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <SectionReveal>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Ready to Upgrade<br />Your Production Line?
            </h2>
            <p className="text-white/50 mb-10 text-lg">
              Talk to our technical team — we'll find the right machine for your operation and deliver it anywhere in the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 bg-[#00CFCF] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#00b8b8] transition-colors shadow-lg shadow-[#00CFCF]/20"
                  data-testid="button-request-quote"
                >
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 border border-white/15 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/5 transition-colors"
                data-testid="button-download-catalog"
              >
                Download Catalog
              </motion.button>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
