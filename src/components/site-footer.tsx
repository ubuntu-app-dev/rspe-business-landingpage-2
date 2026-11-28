"use client";

import { useEffect, useState } from "react";
import { SERVICES } from "@/components/services";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

// PLACEHOLDER social links — replace the "#" hrefs with RSPE's real profiles.
// lucide-react no longer ships brand icons, so these are text marks.
const SOCIALS = [
  { href: "#", label: "RSPE on Facebook (placeholder)", mark: "FB" },
  { href: "#", label: "RSPE on Instagram (placeholder)", mark: "IG" },
  { href: "#", label: "RSPE on LinkedIn (placeholder)", mark: "IN" },
  { href: "#", label: "RSPE on X (placeholder)", mark: "X" },
];

export function SiteFooter() {
  // Read the year after mount: `new Date()` during render is blocked
  // in Client Components at prerender time in Next.js 16.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    // Deferred (not synchronous in the effect body): Next.js 16 blocks
    // `new Date()` during client prerendering, so the year is read
    // after mount instead.
    const id = window.setTimeout(() => setYear(new Date().getFullYear()), 0);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <footer className="border-t border-white/10 bg-[#05070d]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <a href="#home" className="flex items-center gap-2 font-display text-xl font-extrabold tracking-widest text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 font-display text-sm font-black text-white">
              R
            </span>
            RSPE
            <span className="animate-blink text-cyan-400" aria-hidden="true">_</span>
          </a>
          <p className="mt-4 max-w-xs leading-relaxed text-slate-400">
            Smart IT solutions that keep your business moving — software,
            consultation, and network and hardware setup.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 font-mono text-xs font-bold text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <span aria-hidden="true">{social.mark}</span>
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer quick links">
          <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">Quick Links</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-slate-400 transition-colors hover:text-cyan-300">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">Services</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a href="#services" className="text-slate-400 transition-colors hover:text-cyan-300">
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">Get Started</h3>
          <p className="mt-4 leading-relaxed text-slate-400">
            Book a free consultation and get a clear, honest plan for your
            technology.
          </p>
          <a
            href="#contact"
            className="mt-4 inline-block font-display text-sm font-bold tracking-wider text-cyan-300 uppercase underline-offset-4 hover:underline"
          >
            Request a Quote →
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
        © {year} RSPE. All rights reserved.
      </div>
    </footer>
  );
}
