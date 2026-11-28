import { SlidersHorizontal, Layers, Headset, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const POINTS = [
  {
    icon: SlidersHorizontal,
    title: "Tailored solutions",
    text: "No off-the-shelf packages forced on you. We start from how your business actually runs and build around that.",
  },
  {
    icon: Layers,
    title: "End-to-end service",
    text: "From the first conversation to setup and beyond — one team, one point of contact, no hand-offs into the void.",
  },
  {
    icon: Headset,
    title: "Reliable support",
    text: "When something breaks, you talk to a real person who knows your setup — and we stay until it is fixed.",
  },
  {
    icon: ShieldCheck,
    title: "Security-minded setup",
    text: "Every network, device, and system is configured with security in mind from the start, not bolted on later.",
  },
];

export function WhyRspe() {
  return (
    <section id="why" className="border-y border-white/5 bg-[#080c16] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Why RSPE"
          title="Why Businesses Choose RSPE"
          description="Technology is only useful if it makes your work easier. That is the standard every RSPE setup is measured against."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((point) => (
            <article
              key={point.title}
              className="rounded-2xl border border-white/10 bg-[#0a0f1e] p-6 shadow-lg shadow-black/20 transition-colors hover:border-cyan-400/40"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/30">
                <point.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-white">{point.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">{point.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
