"use client";

import { Code2, Compass, Network, Wrench, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

export const SERVICES = [
  {
    id: "software",
    name: "Software Solutions",
    icon: Code2,
    description:
      "Custom software and systems that fit the way your team already works — no forcing your business into someone else's template.",
    benefits: ["Built around your workflow", "Easy for your team to use", "Grows with your business"],
  },
  {
    id: "consultation",
    name: "IT Consultation",
    icon: Compass,
    description:
      "Honest, plain-language advice on what to fix, what to upgrade, and what to leave alone — before you spend anything.",
    benefits: ["Clear priorities, not jargon", "A practical roadmap", "Independent, vendor-neutral advice"],
  },
  {
    id: "network",
    name: "Network Setup",
    icon: Network,
    description:
      "Fast, stable, secure networks for your office — set up properly from day one, so connectivity stops being a daily worry.",
    benefits: ["Reliable Wi-Fi and cabling", "Secure by default", "Ready for remote work"],
  },
  {
    id: "hardware",
    name: "Hardware Setup",
    icon: Wrench,
    description:
      "Computers, printers, and devices sourced, installed, and configured — ready to use on day one, with support when you need it.",
    benefits: ["Sourced and configured for you", "Ready on day one", "Ongoing help included"],
  },
] as const;

export type ServiceName = (typeof SERVICES)[number]["name"];

export function Services({
  onSelectService,
}: {
  onSelectService: (service: ServiceName) => void;
}) {
  return (
    <section id="services" className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading
        kicker="Services"
        title="What RSPE Does For You"
        description="Four services, one goal: technology that works quietly in the background while your business moves forward."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <Card
            key={service.id}
            className="group flex flex-col border-white/10 bg-[#0a0f1e]/90 shadow-lg shadow-black/30 transition-all hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-cyan-500/10"
          >
            <CardHeader>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600/20 text-cyan-300 ring-1 ring-cyan-400/30 transition-colors group-hover:bg-blue-600/30">
                <service.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <CardTitle className="font-display text-lg font-bold text-white">
                {service.name}
              </CardTitle>
              <CardDescription className="text-base leading-relaxed text-slate-400">
                {service.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="flex flex-col gap-2">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-base text-slate-300">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                variant="ghost"
                className="px-0 font-display text-xs tracking-wider text-cyan-300 uppercase hover:bg-transparent hover:text-cyan-200"
                onClick={() => onSelectService(service.name)}
              >
                Get this service
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
