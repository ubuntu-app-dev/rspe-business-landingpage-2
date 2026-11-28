"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/section-heading";

const FAQS = [
  {
    q: "What does a free consultation include?",
    a: "A relaxed conversation about your business and what is slowing you down. We will ask questions, give you our honest first impressions, and outline what a sensible next step could look like — with no obligation to proceed.",
  },
  {
    q: "How long does a typical setup take?",
    a: "It depends on the scope. A small office network or hardware refresh can often be done in days; a custom software project takes longer and is planned in stages, so you see progress early. Your plan will include a realistic timeline before any work starts.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Yes — small and growing businesses are exactly who RSPE is built for. You do not need an in-house IT team or a large budget to get reliable, well-set-up technology.",
  },
  {
    q: "What happens after the work is done?",
    a: "We do not disappear after handover. RSPE provides ongoing support for questions, fixes, and improvements, so the systems we set up keep working as your business changes.",
  },
  {
    q: "How do I get a quote?",
    a: "Use the contact form below or book a free consultation. Tell us what you need — even roughly — and we will come back with a clear quote and a plan, usually within one business day.",
  },
];

export function Faq() {
  // Base UI accordion holds an array of open values; keep at most one
  // open at a time so it behaves like a single/collapsible accordion.
  const [open, setOpen] = useState<string[]>(["item-0"]);
  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        kicker="FAQ"
        title="Questions, Answered"
        description="The things business owners usually ask us first. Anything else — just ask in the contact form below."
      />
      <Accordion value={open} onValueChange={(v) => setOpen(v.slice(-1))} className="mt-10 w-full">
        {FAQS.map((faq, i) => (
          <AccordionItem
            key={faq.q}
            value={`item-${i}`}
            className="border-white/10"
          >
            <AccordionTrigger className="text-left font-display text-base font-bold text-white hover:text-cyan-300 sm:text-lg">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-slate-400">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
