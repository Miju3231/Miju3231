import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Globe } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Technology", href: "/technology" },
  { label: "Certifications", href: "/certifications" },
  { label: "Global Network", href: "/global-network" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" data-testid="link-logo">
              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-8 h-8 rounded bg-[#00CFCF] flex items-center justify-center">
                  <span className="text-white font-bold text-sm">NB</span>
                </div>
                <div>
                  <div className={`font-bold text-lg leading-none tracking-wide transition-colors duration-300 ${scrolled ? "text-gray-900" : "text-white"}`} style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    NANBANG
                  </div>
                  <div className={`text-[9px] leading-none tracking-[0.2em] uppercase transition-colors duration-300 ${scrolled ? "text-gray-500" : "text-white/70"}`}>
                    Technology
                  </div>
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} data-testid={`link-nav-${link.label.toLowerCase().replace(/ /g, "-")}`}>
                  <span className={`px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md cursor-pointer relative group ${
                    location === link.href
                      ? "text-[#00CFCF]"
                      : scrolled
                      ? "text-gray-700 hover:text-[#00CFCF]"
                      : "text-white/80 hover:text-white"
                  }`}>
                    {link.label}
                    {location === link.href && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#00CFCF] rounded-full"
                      />
                    )}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                className={`hidden lg:flex items-center gap-1 text-sm transition-colors duration-200 ${scrolled ? "text-gray-500 hover:text-gray-700" : "text-white/60 hover:text-white"}`}
                data-testid="button-language"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>EN</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              <Link href="/contact" data-testid="link-get-quote">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="hidden lg:flex items-center gap-2 bg-[#00CFCF] text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-[#00b8b8] transition-colors"
                >
                  Get a Quote
                </motion.button>
              </Link>

              <button
                className={`lg:hidden p-2 rounded-md transition-colors ${scrolled ? "text-gray-700" : "text-white"}`}
                onClick={() => setMenuOpen(!menuOpen)}
                data-testid="button-mobile-menu"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white border-b border-gray-100 shadow-xl lg:hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} data-testid={`link-mobile-${link.label.toLowerCase().replace(/ /g, "-")}`}>
                  <div className={`px-4 py-3 rounded-md text-sm font-medium cursor-pointer transition-colors ${
                    location === link.href
                      ? "bg-cyan-50 text-[#00CFCF]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}>
                    {link.label}
                  </div>
                </Link>
              ))}
              <Link href="/contact">
                <div className="mt-3 bg-[#00CFCF] text-white text-center py-3 rounded-md text-sm font-semibold cursor-pointer">
                  Get a Quote
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
