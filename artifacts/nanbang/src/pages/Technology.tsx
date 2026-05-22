import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, Cpu, Zap, Battery, Wifi, Code, Shield } from "lucide-react";
import SectionReveal from "@/components/common/SectionReveal";
import TiltCard from "@/components/common/TiltCard";
import AnimatedCounter from "@/components/common/AnimatedCounter";

const innovations = [
  { icon: Cpu, title: "Servo Motor Technology", desc: "Our proprietary direct-drive servo motors eliminate clutch motors entirely — delivering instantaneous start/stop, programmable speed profiles, and positioning accuracy to ±0.1mm.", badge: "Core Patent" },
  { icon: Zap, title: "Electronic Control Unit", desc: "Custom-designed ECU with real-time stitch monitoring, thread break detection, and automatic tension adjustment. Operates at 8,500 stitches per minute without loss of stitch quality.", badge: "Patented" },
  { icon: Battery, title: "Energy Management System", desc: "Integrated energy monitoring delivers 30% power savings vs. clutch-motor equivalents. Regenerative braking captures energy during deceleration and returns it to the motor bus.", badge: "Eco Certified" },
  { icon: Wifi, title: "Smart Factory Integration", desc: "Optional IoT module enables real-time production monitoring, OEE tracking, and predictive maintenance via industry-standard protocols (MQTT, OPC-UA).", badge: "Industry 4.0" },
  { icon: Code, title: "Programmable Patterns", desc: "Up to 200 built-in stitch patterns with USB programmability. Supports custom embroidery, bar tack, and label attachment sequences through the touchscreen controller.", badge: "Software" },
  { icon: Shield, title: "Safety & Compliance", desc: "Every machine passes CE, IEC 60335, and RoHS compliance testing. Needle-guard sensors and two-hand safety activation are standard on all high-risk operations.", badge: "CE / RoHS" },
];

export default function Technology() {
  useEffect(() => {
    document.title = "Technology — Nanbang Technology";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#0A0E1A] pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,207,207,0.1)_0%,_transparent_70%)]" />
        <div className="absolute top-16 right-16 opacity-10">
          <svg width="300" height="300" viewBox="0 0 300 300" fill="none">
            {[40, 70, 100, 130].map((r) => (
              <circle key={r} cx="150" cy="150" r={r} stroke="#00CFCF" strokeWidth="0.5" strokeDasharray="4 4" />
            ))}
            <circle cx="150" cy="150" r="6" fill="#00CFCF" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-sm mb-6">
            <Link href="/"><span className="hover:text-white/60 cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">Technology</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">R&D & Innovation</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Engineering the<br />Future of Sewing
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              200+ engineers. 200+ active patents. A relentless focus on servo technology, electronic control, and energy efficiency.
            </p>
          </motion.div>
        </div>
      </div>

      {/* R&D Stats */}
      <div className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: 200, suffix: "+", label: "R&D Engineers" },
            { value: 200, suffix: "+", label: "Active Patents" },
            { value: 30, suffix: "%", label: "Energy Savings" },
            { value: 8500, suffix: "", label: "Max SPM" },
          ].map((s, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <div className="text-3xl font-bold text-[#00CFCF] mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Innovations Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Key Technologies</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Proprietary Innovations
            </h2>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {innovations.map((item, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <TiltCard>
                  <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-[#00CFCF]/30 hover:shadow-md transition-all h-full">
                    <div className="flex items-start justify-between mb-5">
                      <div className="w-11 h-11 bg-[#00CFCF]/10 rounded-2xl flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-[#00CFCF]" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#00CFCF] bg-[#00CFCF]/10 px-2 py-1 rounded-full">{item.badge}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0A0E1A]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Request Technical Documentation</h2>
            <p className="text-white/50 mb-8">Download detailed spec sheets, patent summaries, and engineering white papers for our key technology platforms.</p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#00CFCF] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#00b8b8] transition-colors"
                data-testid="button-tech-docs"
              >
                Download Technical Docs
              </motion.button>
            </Link>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
