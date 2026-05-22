import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, CheckCircle, Wrench, ShieldCheck, Layers, Gauge, Settings, Microscope } from "lucide-react";
import SectionReveal from "@/components/common/SectionReveal";
import TiltCard from "@/components/common/TiltCard";
import AnimatedCounter from "@/components/common/AnimatedCounter";

const qcSteps = [
  { step: "01", title: "Raw Material Inspection", desc: "All incoming steel, aluminum, and electronic components are tested to Nanbang material standards before entering production.", icon: Microscope },
  { step: "02", title: "Precision Machining", desc: "CNC machined parts are measured to ±0.01mm tolerances using coordinate measuring machines.", icon: Settings },
  { step: "03", title: "Sub-Assembly Testing", desc: "Mechanical sub-assemblies undergo stitch formation and tension calibration tests on dedicated rigs.", icon: Wrench },
  { step: "04", title: "Electronic Systems Check", desc: "Servo motors, control boards, and sensors are individually burned-in and verified before installation.", icon: Gauge },
  { step: "05", title: "Final Assembly QC", desc: "Every finished machine runs a minimum 2-hour continuous test at maximum rated speed under load.", icon: Layers },
  { step: "06", title: "Pre-Shipment Inspection", desc: "Third-party inspections available. All units are re-verified, lubricated, and packaged to export standards.", icon: ShieldCheck },
];

export default function Manufacturing() {
  useEffect(() => {
    document.title = "Manufacturing — Nanbang Technology";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-[#0A0E1A] pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(0,207,207,0.08)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-sm mb-6">
            <Link href="/"><span className="hover:text-white/60 cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">Manufacturing</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Our Capabilities</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              World-Class<br />Manufacturing
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              120,000 sq.m of production infrastructure, 50+ lines, 1,200+ skilled workers — delivering machines that run for decades.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: 120000, suffix: "", label: "sq.m Production Base" },
            { value: 50, suffix: "+", label: "Production Lines" },
            { value: 1200, suffix: "+", label: "Skilled Employees" },
            { value: 500000, suffix: "+", label: "Units Produced Yearly" },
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

      {/* Quality Control Process */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Quality Assurance</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              6-Stage Quality<br />Control Process
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">Every Nanbang machine passes through six rigorous quality gates before it reaches your factory floor.</p>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qcSteps.map((step, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <TiltCard>
                  <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-[#00CFCF]/30 hover:shadow-md transition-all h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 bg-[#00CFCF]/10 rounded-xl flex items-center justify-center shrink-0">
                        <step.icon className="w-5 h-5 text-[#00CFCF]" />
                      </div>
                      <span className="text-4xl font-bold text-gray-100" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{step.step}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{step.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Production Capabilities */}
      <section className="py-20 bg-[#0A0E1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Capabilities</span>
              <h2 className="text-4xl font-bold text-white mt-3 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Production Infrastructure</h2>
              <div className="space-y-4">
                {[
                  { label: "CNC Machining Centers", value: "120+" },
                  { label: "Assembly Stations", value: "400+" },
                  { label: "Test Benches", value: "80+" },
                  { label: "Annual Production Capacity", value: "500,000+" },
                  { label: "Export Rate", value: "65%+" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center justify-between py-3 border-b border-white/5"
                  >
                    <span className="text-white/60 text-sm">{item.label}</span>
                    <span className="text-[#00CFCF] font-bold">{item.value}</span>
                  </motion.div>
                ))}
              </div>
            </SectionReveal>
            <SectionReveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "CNC Floor", color: "from-slate-800" },
                  { label: "Assembly Line", color: "from-cyan-900" },
                  { label: "Test Lab", color: "from-blue-900" },
                  { label: "Finished Goods", color: "from-zinc-800" },
                ].map((item, i) => (
                  <div key={i} className={`aspect-square rounded-2xl bg-gradient-to-br ${item.color} to-slate-900 flex items-end p-3 border border-white/5`}>
                    <span className="text-white/30 text-xs">{item.label}</span>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Certifications banner */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-6">
          {["ISO 9001:2015", "CE Certified", "SGS Approved", "RoHS Compliant"].map((cert, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-5 py-3 shadow-sm">
                <CheckCircle className="w-4 h-4 text-[#00CFCF]" />
                <span className="font-semibold text-gray-700 text-sm">{cert}</span>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
