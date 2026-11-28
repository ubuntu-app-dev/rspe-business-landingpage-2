"use client";

import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { TopographicFlow } from "@/components/topographic-flow";
import { CurvyLines } from "@/components/curvy-lines";

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-heading" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-blue-700 via-[#0a0f1e] to-[#05070d] px-6 py-14 text-center sm:px-12">
        <div className="absolute inset-0 opacity-40" aria-hidden="true">
          <TopographicFlow
            preset="ocean"
            lineColor="#22d3ee"
            accentColor="#ffffff"
            backgroundColor="transparent"
            speed={0.5}
            opacity={0.5}
            height="100%"
            className="h-full w-full"
          />
        </div>
        <CurvyLines className="opacity-40" />
        <div className="relative flex flex-col items-center gap-5">
          <p className="font-mono text-xs tracking-[0.3em] text-cyan-300 uppercase">
            {"//"} Ready when you are
          </p>
          <h2
            id="cta-heading"
            className="max-w-2xl font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Let&apos;s Make Your Technology Work For You
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate-300">
            Book a free consultation. We will talk through your needs, give
            you an honest view, and a clear quote — no pressure, no jargon.
          </p>
          <a
            href="#contact"
            className={buttonVariants({ size: "lg", className: "clip-corner bg-white px-6 py-6 font-display text-sm tracking-wider text-blue-700 uppercase hover:bg-cyan-100" })}
          >
            Book a Free Consultation
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
