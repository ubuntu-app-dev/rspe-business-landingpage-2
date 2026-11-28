import { MessagesSquare, Map, Rocket, LifeBuoy } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const STEPS = [
  {
    icon: MessagesSquare,
    step: "01",
    title: "Consult",
    text: "We listen first. Tell us what is slowing you down and what you want to achieve — in plain language.",
  },
  {
    icon: Map,
    step: "02",
    title: "Plan",
    text: "You get a clear, honest plan: what we will do, what it costs, and what to expect at each stage.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Implement",
    text: "We set everything up with minimal disruption to your day-to-day work, and test it before we hand it over.",
  },
  {
    icon: LifeBuoy,
    step: "04",
    title: "Support",
    text: "We stay available after launch — for questions, fixes, and improvements as your business grows.",
  },
];

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading
        kicker="How We Work"
        title="A Simple Process, From First Call To Ongoing Support"
        description="No mystery, no surprises. You always know where things stand."
      />
      <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li key={step.title} className="relative rounded-2xl border border-white/10 bg-[#0a0f1e] p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600/20 text-cyan-300 ring-1 ring-cyan-400/30">
                <step.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-display text-2xl font-black text-white/10" aria-hidden="true">
                {step.step}
              </span>
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-white">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-slate-400">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
