import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SectionReveal from "@/components/common/SectionReveal";
import { products } from "@/data/products";

const inquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company name is required"),
  country: z.string().min(2, "Country is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  productInterest: z.string().min(1, "Please select a product interest"),
  message: z.string().min(10, "Please provide more details (min 10 characters)"),
});

type InquiryForm = z.infer<typeof inquirySchema>;

const contactInfo = [
  {
    icon: MapPin,
    title: "Headquarters",
    lines: ["Ruian City, Zhejiang Province", "China 325200"],
  },
  {
    icon: Phone,
    title: "Phone & Fax",
    lines: ["+86-577-6588-8888", "Fax: +86-577-6588-8889"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@nb668.com", "sales@nb668.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon–Fri: 8:30 AM – 6:00 PM CST", "Response within 24 hours"],
  },
];

export default function Contact() {
  useEffect(() => {
    document.title = "Contact — Nanbang Technology";
  }, []);

  const { register, handleSubmit, formState: { errors, isSubmitSuccessful }, reset } = useForm<InquiryForm>({
    resolver: zodResolver(inquirySchema),
  });

  const onSubmit = (data: InquiryForm) => {
    console.log("Inquiry submitted:", data);
    reset();
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#0A0E1A] pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(0,207,207,0.1)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/30 text-sm mb-6">
            <Link href="/"><span className="hover:text-white/60 cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">Contact</span>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#00CFCF] text-sm font-semibold tracking-widest uppercase">Get in Touch</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Let's Build Your<br />Production Line
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              Whether you need a single machine or an entire factory outfitting — our technical team is ready to help. Response guaranteed within 24 hours.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {contactInfo.map((info, i) => (
            <SectionReveal key={i} delay={i * 0.08}>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-[#00CFCF]/10 rounded-xl flex items-center justify-center shrink-0">
                  <info.icon className="w-4 h-4 text-[#00CFCF]" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm mb-1">{info.title}</div>
                  {info.lines.map((line, j) => (
                    <div key={j} className="text-gray-400 text-xs">{line}</div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <SectionReveal>
                <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Send an Inquiry</h2>
                <p className="text-gray-500 text-sm mb-8">Fill in your details and our team will respond within 24 hours with a quote or technical recommendation.</p>

                {isSubmitSuccessful ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-[#00CFCF]/10 border border-[#00CFCF]/20 rounded-2xl p-10 text-center"
                  >
                    <div className="w-14 h-14 bg-[#00CFCF]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ArrowRight className="w-7 h-7 text-[#00CFCF]" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Inquiry Sent Successfully</h3>
                    <p className="text-gray-500 text-sm">Our technical team will review your request and respond within 24 hours with a personalized recommendation.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" data-testid="form-inquiry">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full Name *</label>
                        <input
                          {...register("name")}
                          placeholder="John Smith"
                          data-testid="input-name"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF]"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Company *</label>
                        <input
                          {...register("company")}
                          placeholder="Acme Garments Ltd."
                          data-testid="input-company"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF]"
                        />
                        {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Country *</label>
                        <input
                          {...register("country")}
                          placeholder="Germany"
                          data-testid="input-country"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF]"
                        />
                        {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phone / WhatsApp</label>
                        <input
                          {...register("phone")}
                          placeholder="+49 xxx xxxx xxxx"
                          data-testid="input-phone"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Address *</label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="john@company.com"
                        data-testid="input-email"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF]"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Product Interest *</label>
                      <select
                        {...register("productInterest")}
                        data-testid="select-product"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF] bg-white"
                      >
                        <option value="">Select a product category...</option>
                        <option value="overlock">Overlock / Serger Machines</option>
                        <option value="flatlock">Flatlock / Interlock Machines</option>
                        <option value="buttonhole">Buttonhole Machines</option>
                        <option value="bartack">Bar Tack Machines</option>
                        <option value="button">Button Sewing Machines</option>
                        <option value="straight">Straight Stitch Machines</option>
                        <option value="special">Special Purpose Machines</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.model}>{p.model} — {p.name}</option>
                        ))}
                      </select>
                      {errors.productInterest && <p className="text-red-500 text-xs mt-1">{errors.productInterest.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Message / Requirements *</label>
                      <textarea
                        {...register("message")}
                        rows={5}
                        placeholder="Describe your requirements — quantity, fabric types, production volume, delivery timeline..."
                        data-testid="input-message"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CFCF]/30 focus:border-[#00CFCF] resize-none"
                      />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#00CFCF] text-white py-4 rounded-xl font-semibold hover:bg-[#00b8b8] transition-colors flex items-center justify-center gap-2"
                      data-testid="button-submit-inquiry"
                    >
                      Send Inquiry <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </form>
                )}
              </SectionReveal>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <SectionReveal direction="right" delay={0.1}>
                <div className="bg-[#0A0E1A] rounded-2xl p-6 text-white">
                  <div className="w-10 h-10 bg-[#00CFCF]/10 rounded-xl flex items-center justify-center mb-4">
                    <MessageCircle className="w-5 h-5 text-[#00CFCF]" />
                  </div>
                  <h3 className="font-bold mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>WhatsApp Direct</h3>
                  <p className="text-white/50 text-sm mb-4">Chat with our sales team instantly via WhatsApp for urgent inquiries.</p>
                  <a href="https://wa.me/8657765888888" target="_blank" rel="noreferrer">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      className="w-full bg-green-600 hover:bg-green-500 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
                      data-testid="button-whatsapp"
                    >
                      Open WhatsApp
                    </motion.button>
                  </a>
                </div>
              </SectionReveal>

              <SectionReveal direction="right" delay={0.2}>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Response Commitment</h3>
                  <div className="space-y-3">
                    {[
                      { time: "Within 2 hours", action: "Initial acknowledgment" },
                      { time: "Within 24 hours", action: "Technical response & quote" },
                      { time: "Within 3 days", action: "Full commercial proposal" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                        <span className="text-xs text-gray-500">{item.action}</span>
                        <span className="text-xs font-semibold text-[#00CFCF]">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal direction="right" delay={0.3}>
                <div className="bg-[#00CFCF]/5 border border-[#00CFCF]/15 rounded-2xl p-6">
                  <h3 className="font-bold text-gray-900 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Download Catalog</h3>
                  <p className="text-gray-500 text-sm mb-4">Get the full 2024 Nanbang product catalog with specifications, pricing guidelines, and technical drawings.</p>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    className="w-full bg-[#00CFCF] text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-[#00b8b8] transition-colors"
                    data-testid="button-download-catalog"
                  >
                    Download PDF Catalog
                  </motion.button>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
