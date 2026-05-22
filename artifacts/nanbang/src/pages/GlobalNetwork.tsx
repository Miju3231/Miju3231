import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, Globe, MapPin, Users, Building2, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SectionReveal from "@/components/common/SectionReveal";
import TiltCard from "@/components/common/TiltCard";
import AnimatedCounter from "@/components/common/AnimatedCounter";

const regions = [
  { name: "Europe", countries: "Germany, Italy, Spain, France, UK, Turkey, Poland, Netherlands", flag: "🌍", dealers: 28 },
  { name: "Southeast Asia", countries: "Bangladesh, Vietnam, Indonesia, Thailand, Cambodia, Myanmar", flag: "🌏", dealers: 42 },
  { name: "South Asia", countries: "India, Pakistan, Sri Lanka, Nepal", flag: "🌏", dealers: 19 },
  { name: "Middle East", countries: "UAE, Saudi Arabia, Egypt, Jordan, Morocco, Tunisia", flag: "🌍", dealers: 15 },
  { name: "Americas", countries: "USA, Mexico, Brazil, Colombia, Peru, Argentina", flag: "🌎", dealers: 22 },
  { name: "Africa", countries: "Nigeria, South Africa, Kenya, Ethiopia, Ghana", flag: "🌍", dealers: 11 },
];

const distributorSchema = z.object({
  companyName: z.string().min(2, "Company name required"),
  contactName: z.string().min(2, "Contact name required"),
  country: z.string().min(2, "Country required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(6, "Phone required"),
  experience: z.string().min(10, "Please describe your experience"),
});

type DistributorForm = z.infer<typeof distributorSchema>;

export default function GlobalNetwork() {
  useEffect(() => {
    document.title = "Global Network — Nanbang Technology";
  }, []);

  const { register, handleSubmit, formState: { errors, isSubmitSuccessful }, reset } = useForm<DistributorForm>({
    resolver: zodResolver(distributorSchema),
  });

  const onSubmit = (data: DistributorForm) => {
    console.log("Distributor application:", data);
    reset();
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#0A0E1A] pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,207,207,0.08)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-sm mb-6">
            <Link href="/"><span className="hover:text-white/60 cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">Global Network</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Worldwide Presence</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Delivering to<br />80+ Countries
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              A global distribution network built over 30 years — with authorized dealers, service centers, and logistics partners in every major garment-manufacturing region.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: 80, suffix: "+", label: "Countries" },
            { value: 137, suffix: "+", label: "Authorized Dealers" },
            { value: 5000, suffix: "+", label: "Global Clients" },
            { value: 6, suffix: "", label: "Continents Served" },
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

      {/* Map Visualization */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Our Coverage</h2>
          </SectionReveal>
          <div className="bg-[#0A0E1A] rounded-2xl overflow-hidden p-6 md:p-10 mb-12">
            <div className="aspect-[2/1] max-w-3xl mx-auto">
              <svg viewBox="0 0 800 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="800" height="400" fill="#0d1a2e" />
                {[
                  [200, 130, "Europe"],
                  [430, 200, "Asia"],
                  [170, 220, "Americas"],
                  [540, 150, "SE Asia"],
                  [340, 280, "Middle East"],
                  [270, 290, "Africa"],
                ].map(([cx, cy, label], i) => (
                  <g key={i}>
                    <circle cx={cx as number} cy={cy as number} r="4" fill="#00CFCF" />
                    <circle cx={cx as number} cy={cy as number} r="12" fill="none" stroke="#00CFCF" strokeWidth="1" opacity="0.4">
                      <animate attributeName="r" from="5" to="20" dur={`${2.5 + i * 0.4}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.5" to="0" dur={`${2.5 + i * 0.4}s`} repeatCount="indefinite" />
                    </circle>
                    <text x={(cx as number) + 10} y={(cy as number) - 8} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="Inter">{label as string}</text>
                  </g>
                ))}
                <text x="400" y="385" textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="10" fontFamily="Inter">Nanbang Global Distribution Network</text>
              </svg>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {regions.map((region, i) => (
              <SectionReveal key={i} delay={i * 0.07}>
                <TiltCard>
                  <div className="bg-white rounded-2xl border border-gray-100 hover:border-[#00CFCF]/30 hover:shadow-md transition-all p-6 h-full">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-[#00CFCF]" />
                        <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{region.name}</h3>
                      </div>
                      <span className="text-xs bg-cyan-50 text-[#00CFCF] font-semibold px-2 py-1 rounded-full">
                        {region.dealers} Dealers
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed">{region.countries}</p>
                  </div>
                </TiltCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Distributor */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <SectionReveal>
              <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Partnership</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Become an<br />Authorized Distributor
              </h2>
              <p className="text-gray-500 mb-6 leading-relaxed">
                Join Nanbang's global dealer network and offer your customers world-class industrial sewing machines backed by comprehensive technical support and competitive margins.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Building2, title: "Exclusive Territory Rights", desc: "Defined geographic exclusivity for qualified distributors." },
                  { icon: Users, title: "Training & Certification", desc: "Free technical training at our Zhejiang facility." },
                  { icon: MapPin, title: "Marketing Support", desc: "Co-op marketing funds, demo machines, and branded materials." },
                  { icon: ArrowRight, title: "After-Sales Backing", desc: "Spare parts depot support and 24-hour technical hotline." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-cyan-50 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-[#00CFCF]" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{item.title}</div>
                      <div className="text-gray-400 text-xs">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal direction="right">
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h3 className="font-bold text-gray-900 text-xl mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Distributor Application</h3>
                {isSubmitSuccessful ? (
                  <div className="text-center py-10">
                    <div className="w-14 h-14 bg-[#00CFCF]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ChevronRight className="w-7 h-7 text-[#00CFCF]" />
                    </div>
                    <p className="font-semibold text-gray-900 mb-1">Application Received</p>
                    <p className="text-gray-500 text-sm">Our partnerships team will review and respond within 3 business days.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="form-distributor">
                    {[
                      { id: "companyName", label: "Company Name", type: "text", placeholder: "Your company name" },
                      { id: "contactName", label: "Contact Name", type: "text", placeholder: "Your full name" },
                      { id: "country", label: "Country / Region", type: "text", placeholder: "e.g. Germany" },
                      { id: "email", label: "Email Address", type: "email", placeholder: "you@company.com" },
                      { id: "phone", label: "Phone / WhatsApp", type: "text", placeholder: "+49 xxx xxxx xxxx" },
                    ].map((field) => (
                      <div key={field.id}>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">{field.label}</label>
                        <input
                          {...register(field.id as keyof DistributorForm)}
                          type={field.type}
                          placeholder={field.placeholder}
                          data-testid={`input-dist-${field.id}`}
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF] bg-white"
                        />
                        {errors[field.id as keyof DistributorForm] && (
                          <p className="text-red-500 text-xs mt-1">{errors[field.id as keyof DistributorForm]?.message}</p>
                        )}
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Experience & Market</label>
                      <textarea
                        {...register("experience")}
                        rows={3}
                        placeholder="Describe your experience in industrial sewing or textile machinery..."
                        data-testid="input-dist-experience"
                        className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF] bg-white resize-none"
                      />
                      {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience.message}</p>}
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#00CFCF] text-white py-3 rounded-lg font-semibold hover:bg-[#00b8b8] transition-colors"
                      data-testid="button-submit-distributor"
                    >
                      Submit Application
                    </motion.button>
                  </form>
                )}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
