"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import RollingLink from "@/components/ui/RollingLink";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/industries", label: "Industries" },
    { href: "/capabilities", label: "Capabilities" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex items-center ${
          scrolled
            ? "h-[72px] bg-deep/80 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)]"
            : "h-[92px] bg-gradient-to-b from-deep/50 to-transparent"
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3" onClick={handleLinkClick} aria-label="Shiv Krishna Engineers — home">
            <BrandMark />
          </Link>

          {/* Desktop Nav */}
          <nav 
            className="hidden lg:flex items-center gap-2"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const showPill = hoveredLink === link.href || (hoveredLink === null && isActive);

              return (
                <RollingLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={isActive}
                  showPill={showPill}
                  onMouseEnter={() => setHoveredLink(link.href)}
                  className="text-white/90 hover:text-white text-[15px] tracking-[-0.005em]"
                />
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Button
              href="/contact"
              size="sm"
              variant="accent"
              className="hidden md:inline-flex"
            >
              Request a Quote
            </Button>

            <button
              className="lg:hidden p-2 text-white"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-deep shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-6 h-[80px] border-b border-white/10">
                <BrandMark />
                <button onClick={() => setIsOpen(false)} className="p-2 text-white" aria-label="Close menu">
                  <X size={24} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-8">
                <ul className="divide-y divide-white/10">
                  {navLinks.map((link, i) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={handleLinkClick}
                        className={`flex items-baseline gap-4 py-4 text-[26px] font-semibold tracking-[-0.03em] transition-colors ${
                          pathname === link.href ? "text-brand-bright" : "text-white hover:text-brand-bright"
                        }`}
                      >
                        <span className="font-mono text-[12px] font-medium text-white/40 tracking-[0.1em]">
                          0{i + 1}
                        </span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="p-6 border-t border-white/10">
                <Button
                  href="/contact"
                  onClick={handleLinkClick}
                  variant="accent"
                  className="w-full"
                >
                  Request a Quote
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function BrandMark() {
  return (
    <span className="flex items-center gap-3">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/20 backdrop-blur-sm transition-colors duration-500 group-hover:bg-brand-bright/20">
        <span className="font-heading text-[15px] font-extrabold tracking-[-0.04em] text-white">SK</span>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-brand-bright" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[17px] font-bold tracking-[-0.025em] text-white">Shiv Krishna</span>
        <span className="mt-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.24em] text-white/55">Engineers</span>
      </span>
    </span>
  );
}
