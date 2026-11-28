"use client";

import { useCallback, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { WhyRspe } from "@/components/why-rspe";
import { Process } from "@/components/process";
import { About } from "@/components/about";
import { Faq } from "@/components/faq";
import { CtaBanner } from "@/components/cta-banner";
import { ContactSection } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";

/**
 * RSPE landing page.
 *
 * The page itself is a Client Component because the Services cards
 * pre-fill the contact form's "Service needed" field (shared state).
 * All content sections are server-renderable components; only the
 * interactive pieces (header menu, form, Spline, canvas) are client.
 */
export default function Home() {
  const [selectedService, setSelectedService] = useState("");

  const handleSelectService = useCallback((service: string) => {
    setSelectedService(service);
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    // Move keyboard focus to the form once the scroll starts.
    window.setTimeout(() => {
      document.getElementById("name")?.focus({ preventScroll: true });
    }, 600);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#05070d] text-slate-100">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <WhyRspe />
        <Process />
        <About />
        <Faq />
        <CtaBanner />
        <ContactSection
          service={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
