"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { TopographicFlow } from "@/components/topographic-flow";
import { RefractedText } from "@/components/refracted-text";
import { CurvyLines } from "@/components/curvy-lines";
import { SineWaveCanvas } from "@/components/sine-wave-canvas";
import { SplineScene } from "@/components/spline-scene";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* React Drops Topographic Flow — evolving contour lines, the
          curvy-lines background, tinted RSPE cyan/blue. */}
      <div className="absolute inset-0" aria-hidden="true">
        <TopographicFlow
          preset="survey"
          lineColor="#22d3ee"
          accentColor="#2563eb"
          backgroundColor="#05070d"
          speed={0.6}
          opacity={0.55}
          height="100%"
          className="h-full w-full"
        />
      </div>
      <CurvyLines className="opacity-60" />
      <SineWaveCanvas />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pt-24 lg:pb-28">
        <div className="flex flex-col items-start gap-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {"//"} IT Solutions for Growing Businesses
          </p>

          {/* React Drops Refracted Text — glass display word for RSPE. */}
          <div className="h-20 w-full max-w-md overflow-hidden sm:h-24" aria-hidden="true">
            <RefractedText
              text="RSPE"
              theme="dark"
              topColor="#22d3ee"
              bottomColor="#2563eb"
              beamColor="#22d3ee"
              fontSize="84px"
              fontFamily="'Orbitron', 'Arial Black', sans-serif"
              fontWeight={900}
            />
          </div>

          <h1 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            Smart IT Solutions That Keep Your Business{" "}
            <span className="text-cyan-400">Moving</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Software, expert IT guidance, and reliable network and hardware
            setup — tailored to how your business actually works, so your
            team can focus on the work, not the tech.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className={buttonVariants({ size: "lg", className: "clip-corner bg-blue-600 px-6 py-6 font-display text-sm tracking-wider text-white uppercase hover:bg-blue-500" })}
            >
              Request a Quote
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className={buttonVariants({ size: "lg", variant: "outline", className: "clip-corner border-cyan-400/40 bg-transparent px-6 py-6 font-display text-sm tracking-wider text-cyan-300 uppercase hover:bg-cyan-400/10 hover:text-cyan-200" })}
            >
              View Services
            </a>
          </div>

          <p className="font-mono text-xs tracking-[0.2em] text-slate-500 uppercase">
            {"//"} No jargon. No pressure. Just a clear next step.
          </p>
        </div>

        <div className="relative h-[380px] sm:h-[440px] lg:h-[520px]">
          <SplineScene className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
