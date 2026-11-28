import { SectionHeading } from "@/components/section-heading";
import { SplineScene } from "@/components/spline-scene";

export function About() {
  return (
    <section id="about" className="border-y border-white/5 bg-[#080c16] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            align="left"
            kicker="About RSPE"
            title="Technology, Built Around Your Business"
            description="RSPE is an IT solutions company that helps small and growing businesses get the most out of their technology — without the jargon, the overselling, or the surprise bills."
          />
          <p className="mt-5 leading-relaxed text-slate-300">
            Our mission is simple: make good technology accessible to
            businesses that do not have a full IT department. We handle the
            software, the network, and the hardware, so owners and their
            teams can get on with running the business.
          </p>
          <p className="mt-4 leading-relaxed text-slate-300">
            Every engagement starts with a conversation, not a sales pitch.
            If we are not the right fit for what you need, we will tell you
            — and point you in the right direction.
          </p>
          <p className="mt-6 font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
            {"//"} Software · Consultation · Network · Hardware
          </p>
        </div>
        <div className="relative h-[360px] sm:h-[420px]">
          <SplineScene label="RSPE About — interactive 3D scene" className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
