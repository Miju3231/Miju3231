import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, Award, CheckCircle, ShieldCheck, Globe } from "lucide-react";
import SectionReveal from "@/components/common/SectionReveal";
import TiltCard from "@/components/common/TiltCard";

const certs = [
  {
    name: "ISO 9001:2015",
    authority: "Bureau Veritas",
    date: "Renewed 2024",
    scope: "Quality Management System for the design, manufacture and distribution of industrial sewing machines.",
    color: "from-blue-900 to-blue-800",
    icon: ShieldCheck,
  },
  {
    name: "CE Marking",
    authority: "TÜV Rheinland",
    date: "Valid 2024–2026",
    scope: "Electromagnetic Compatibility (EMC) and Low Voltage Directive compliance for EU market access.",
    color: "from-[#0A0E1A] to-[#0d1a2e]",
    icon: Globe,
  },
  {
    name: "SGS Testing",
    authority: "SGS International",
    date: "Annual Renewal",
    scope: "Third-party performance, safety, and durability testing across all machine categories.",
    color: "from-cyan-900 to-cyan-800",
    icon: Award,
  },
  {
    name: "RoHS Compliance",
    authority: "Intertek",
    date: "Valid 2024",
    scope: "Restriction of Hazardous Substances compliance for all electronic components and circuit boards.",
    color: "from-slate-800 to-slate-700",
    icon: CheckCircle,
  },
  {
    name: "China CCC",
    authority: "CNCA",
    date: "Permanent",
    scope: "China Compulsory Certification for domestic sales and distribution across the Chinese market.",
    color: "from-red-900 to-red-800",
    icon: ShieldCheck,
  },
  {
    name: "High-Tech Enterprise",
    authority: "Ministry of Science & Technology",
    date: "2019, 2022",
    scope: "National recognition for significant R&D investment, innovation output, and patent portfolio.",
    color: "from-violet-900 to-violet-800",
    icon: Award,
  },
];

const testingStandards = [
  "IEC 60335-1 — Household and Similar Electrical Appliances",
  "IEC 60204-1 — Safety of Machinery",
  "EN 55014 — EMC Requirements for Household Appliances",
  "ISO 4916 — Textile Machinery — Seam Types",
  "REACH Regulation (EC) No. 1907/2006",
  "WEEE Directive 2012/19/EU",
];

export default function Certifications() {
  useEffect(() => {
    document.title = "Certifications — Nanbang Technology";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#0A0E1A] pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(0,207,207,0.08)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-sm mb-6">
            <Link href="/"><span className="hover:text-white/60 cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">Certifications</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Quality Credentials</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Internationally<br />Certified Quality
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              Every Nanbang machine is backed by international certifications from the world's most respected testing authorities.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-16">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Our Certifications</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Global Compliance
            </h2>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certs.map((cert, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <TiltCard>
                  <div className="rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all h-full">
                    <div className={`bg-gradient-to-br ${cert.color} p-6 flex items-center gap-4`}>
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <cert.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{cert.name}</div>
                        <div className="text-white/50 text-xs">{cert.authority}</div>
                      </div>
                    </div>
                    <div className="bg-white p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="w-3.5 h-3.5 text-[#00CFCF]" />
                        <span className="text-xs text-[#00CFCF] font-semibold">{cert.date}</span>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed">{cert.scope}</p>
                    </div>
                  </div>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="mb-10">
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Testing Standards</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Applicable Standards
            </h2>
          </SectionReveal>
          <div className="grid md:grid-cols-2 gap-3">
            {testingStandards.map((std, i) => (
              <SectionReveal key={i} delay={i * 0.06}>
                <div className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 border border-gray-100">
                  <CheckCircle className="w-4 h-4 text-[#00CFCF] shrink-0" />
                  <span className="text-sm text-gray-700">{std}</span>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0A0E1A]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Need Certification Documentation?
            </h2>
            <p className="text-white/50 mb-7">Request copies of our certificates, test reports, or conformity declarations for your procurement process.</p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#00CFCF] text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-[#00b8b8] transition-colors"
                data-testid="button-request-certs"
              >
                Request Documents
              </motion.button>
            </Link>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
