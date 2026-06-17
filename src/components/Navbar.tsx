"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";

const sections = [
  { label: "About", anchor: "about" },
  { label: "Experience", anchor: "experience" },
  { label: "Skills", anchor: "skills" },
  { label: "Education", anchor: "education" },
  { label: "Contact", anchor: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === "/";

  // Build href: on home use hash-only (no reload), elsewhere use full path
  const href = (anchor: string) => (isHome ? `#${anchor}` : `/#${anchor}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0F172A]/90 backdrop-blur-md border-b border-[#475569]/40"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="/"
          className="text-sm font-semibold tracking-tight text-[#F8FAFC] hover:text-[#22C55E] transition-colors duration-200 shrink-0"
        >
          LGL<span className="text-[#22C55E]">.</span>
        </a>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-1">
          {/* Portfolio dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setOpen((o) => !o)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
                open || isHome
                  ? "text-[#F8FAFC] bg-[#1E293B]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B]/60"
              }`}
            >
              Portfolio
              <motion.svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="currentColor"
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute left-0 top-full mt-2 w-44 bg-[#1E293B] border border-[#475569]/40 rounded-xl shadow-xl overflow-hidden"
                >
                  {sections.map((s, i) => (
                    <a
                      key={s.anchor}
                      href={href(s.anchor)}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#334155]/50 transition-colors duration-150 cursor-pointer"
                    >
                      <span className="text-[#22C55E] text-xs font-mono opacity-60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s.label}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Divider */}
          <span className="w-px h-4 bg-[#475569]/40 mx-1" />

          {/* Architecture link */}
          <a
            href="/architecture"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
              pathname === "/architecture"
                ? "text-[#22C55E] bg-[#22C55E]/10"
                : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B]/60"
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path d="M17.5 14v3m0 3v.5M17.5 17h3m-6 0h.5" />
            </svg>
            Architecture
          </a>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <a
            href={href("contact")}
            className="text-sm font-medium px-4 py-1.5 rounded-full border border-[#22C55E] text-[#22C55E] hover:bg-[#22C55E] hover:text-[#0F172A] transition-all duration-200 cursor-pointer"
          >
            Work with me
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] transition-colors duration-200 cursor-pointer"
            aria-label="Toggle menu"
          >
            <motion.svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </>
              )}
            </motion.svg>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-[#0F172A]/95 backdrop-blur-md border-t border-[#475569]/30"
          >
            <div className="px-6 py-4 space-y-1">
              <p className="text-[10px] font-semibold text-[#475569] tracking-widest uppercase mb-2">Portfolio</p>
              {sections.map((s, i) => (
                <a
                  key={s.anchor}
                  href={href(s.anchor)}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <span className="text-[#22C55E] text-xs font-mono opacity-60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.label}
                </a>
              ))}
              <div className="border-t border-[#475569]/30 pt-3 mt-3">
                <a
                  href="/architecture"
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 py-2 text-sm transition-colors cursor-pointer ${
                    pathname === "/architecture" ? "text-[#22C55E]" : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  Architecture
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
