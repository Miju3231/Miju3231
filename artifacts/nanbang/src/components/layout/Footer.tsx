import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Linkedin, Youtube, Globe } from "lucide-react";

const footerLinks = {
  Products: [
    { label: "Overlock Machines", href: "/products" },
    { label: "Flatlock Machines", href: "/products" },
    { label: "Buttonhole Machines", href: "/products" },
    { label: "Bar Tack Machines", href: "/products" },
    { label: "Special Purpose", href: "/products" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Manufacturing", href: "/manufacturing" },
    { label: "Technology", href: "/technology" },
    { label: "Certifications", href: "/certifications" },
    { label: "News", href: "/news" },
  ],
  Support: [
    { label: "Global Network", href: "/global-network" },
    { label: "Download Center", href: "/contact" },
    { label: "Inquiry Form", href: "/contact" },
    { label: "Distributor Application", href: "/contact" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0E1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded bg-[#00CFCF] flex items-center justify-center">
                <span className="text-white font-bold">NB</span>
              </div>
              <div>
                <div className="font-bold text-xl tracking-wide" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>NANBANG</div>
                <div className="text-[9px] tracking-[0.2em] text-white/40 uppercase">Technology</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Zhejiang Nanbang Technology Co., Ltd. — a world-leading manufacturer of industrial sewing machines, exporting precision engineering to 80+ countries since 1993.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-white/50">
                <MapPin className="w-4 h-4 text-[#00CFCF] mt-0.5 shrink-0" />
                <span>Ruian City, Zhejiang Province, China 325200</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Phone className="w-4 h-4 text-[#00CFCF] shrink-0" />
                <span>+86-577-6588-8888</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Mail className="w-4 h-4 text-[#00CFCF] shrink-0" />
                <span>info@nb668.com</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              {[Linkedin, Youtube, Globe].map((Icon, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1, color: "#00CFCF" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-[#00CFCF] hover:border-[#00CFCF]/30 transition-colors"
                  data-testid={`button-social-${i}`}
                >
                  <Icon className="w-4 h-4" />
                </motion.button>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>
                      <span className="text-white/45 text-sm hover:text-[#00CFCF] transition-colors cursor-pointer">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Zhejiang Nanbang Technology Co., Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/30">
            <span className="hover:text-white/50 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white/50 cursor-pointer transition-colors">Terms of Use</span>
            <span className="hover:text-white/50 cursor-pointer transition-colors">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
