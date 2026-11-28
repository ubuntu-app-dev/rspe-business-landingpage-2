"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Copy, Mail, MailOpen, MapPin, Clock, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeading } from "@/components/section-heading";
import { SERVICES, type ServiceName } from "@/components/services";

/**
 * PLACEHOLDER contact details — replace with RSPE's real details.
 * The form does NOT send anything to a server: on submit it prepares
 * an email (mailto) and a copyable request text. That is stated on the
 * page so nobody mistakes it for a submitted enquiry.
 */
export const PLACEHOLDER_EMAIL = "hello@rspe.example";
export const PLACEHOLDER_PHONE = "+00 000 000 0000";
export const PLACEHOLDER_ADDRESS = "123 Placeholder Street, City, Country";
export const PLACEHOLDER_HOURS = "Mon–Fri, 9:00–17:00";

type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactSection({
  service,
  onServiceChange,
}: {
  service: string;
  onServiceChange: (service: string) => void;
}) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<null | { mailto: string; text: string }>(null);
  const [copied, setCopied] = useState(false);

  const set = (field: keyof FormValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  function validate(v: FormValues): FormErrors {
    const errs: FormErrors = {};
    if (!v.name.trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
      errs.email = "Please enter a valid email address.";
    if (v.phone.trim() && v.phone.replace(/\D/g, "").length < 7)
      errs.phone = "That phone number looks too short.";
    if (!v.service) errs.service = "Please choose a service.";
    if (v.message.trim().length < 10)
      errs.message = "Please tell us a little more (at least 10 characters).";
    return errs;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const merged = { ...values, service };
    const errs = validate(merged);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const firstError = document.querySelector<HTMLElement>("[aria-invalid='true']");
      firstError?.focus();
      return;
    }
    const subject = `Consultation request — ${merged.service} — ${merged.name}`;
    const text = [
      `Name: ${merged.name}`,
      merged.company ? `Company: ${merged.company}` : null,
      `Email: ${merged.email}`,
      merged.phone ? `Phone: ${merged.phone}` : null,
      `Service needed: ${merged.service}`,
      "",
      merged.message,
    ]
      .filter(Boolean)
      .join("\n");
    setSubmitted({
      mailto: `mailto:${PLACEHOLDER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
      text: `${subject}\n\n${text}`,
    });
    setCopied(false);
  }

  async function copyRequest() {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const fieldError = (field: keyof FormValues) =>
    errors[field] ? (
      <p id={`${field}-error`} role="alert" className="mt-1 text-sm text-red-400">
        {errors[field]}
      </p>
    ) : null;

  return (
    <section id="contact" className="border-t border-white/5 bg-[#080c16] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Contact"
          title="Request a Consultation or a Quote"
          description="Tell us what you need — even roughly. We reply with a clear next step, usually within one business day."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          {/* Contact details (placeholders) */}
          <aside className="flex flex-col gap-6 lg:col-span-2" aria-label="Contact details">
            <div className="rounded-2xl border border-white/10 bg-[#0a0f1e] p-6">
              <h3 className="font-display text-lg font-bold text-white">Talk to RSPE</h3>
              <p className="mt-2 leading-relaxed text-slate-400">
                Prefer email or a call? Reach us at the details below — or
                send the form and we will come to you.
              </p>
              <ul className="mt-5 flex flex-col gap-4 text-base">
                <li className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>
                    <span className="block text-slate-300">{PLACEHOLDER_EMAIL}</span>
                    <span className="font-mono text-xs text-slate-500">PLACEHOLDER EMAIL</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>
                    <span className="block text-slate-300">{PLACEHOLDER_PHONE}</span>
                    <span className="font-mono text-xs text-slate-500">PLACEHOLDER PHONE</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>
                    <span className="block text-slate-300">{PLACEHOLDER_ADDRESS}</span>
                    <span className="font-mono text-xs text-slate-500">PLACEHOLDER ADDRESS</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>
                    <span className="block text-slate-300">{PLACEHOLDER_HOURS}</span>
                    <span className="font-mono text-xs text-slate-500">PLACEHOLDER HOURS</span>
                  </span>
                </li>
              </ul>
            </div>
            <p className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5 text-base leading-relaxed text-slate-300">
              <strong className="font-display text-cyan-300">No pressure, no jargon.</strong>{" "}
              The consultation is free, and if we are not the right fit, we
              will say so.
            </p>
          </aside>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div
                className="rounded-2xl border border-cyan-400/30 bg-[#0a0f1e] p-6 sm:p-8"
                role="status"
              >
                <CheckCircle2 className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Your request is ready to send
                </h3>
                <p className="mt-2 leading-relaxed text-slate-300">
                  This form does not send anything to a server. Your request
                  has been prepared as an email — open it in your email app,
                  or copy the text and send it however you prefer.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={submitted.mailto}
                    className={buttonVariants({ className: "clip-corner bg-blue-600 font-display text-xs tracking-wider uppercase hover:bg-blue-500" })}
                  >
                    <MailOpen className="mr-2 h-4 w-4" aria-hidden="true" />
                    Open in Email App
                  </a>
                  <Button
                    variant="outline"
                    onClick={copyRequest}
                    className="clip-corner border-cyan-400/40 bg-transparent font-display text-xs tracking-wider text-cyan-300 uppercase hover:bg-cyan-400/10"
                  >
                    <Copy className="mr-2 h-4 w-4" aria-hidden="true" />
                    {copied ? "Copied!" : "Copy Request Text"}
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setSubmitted(null);
                      setValues(initialValues);
                      onServiceChange("");
                    }}
                    className="text-slate-300 hover:text-white"
                  >
                    Start over
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-white/10 bg-[#0a0f1e] p-6 sm:p-8"
                aria-label="Request a consultation or quote"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Your name *</Label>
                    <Input
                      id="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      placeholder="Jane Santos"
                      className="mt-1.5 bg-white/5"
                    />
                    {fieldError("name")}
                  </div>
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) => set("company", e.target.value)}
                      placeholder="Your business name"
                      className="mt-1.5 bg-white/5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      placeholder="you@company.com"
                      className="mt-1.5 bg-white/5"
                    />
                    {fieldError("email")}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      placeholder="+00 000 000 0000"
                      className="mt-1.5 bg-white/5"
                    />
                    {fieldError("phone")}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="service">Service needed *</Label>
                    <Select
                      value={service}
                      onValueChange={(v) => {
                        if (v) onServiceChange(v);
                        setErrors((e) => ({ ...e, service: undefined }));
                      }}
                    >
                      <SelectTrigger
                        id="service"
                        aria-invalid={!!errors.service}
                        aria-describedby={errors.service ? "service-error" : undefined}
                        className="mt-1.5 w-full bg-white/5"
                      >
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES.map((s: { name: ServiceName }) => (
                          <SelectItem key={s.name} value={s.name}>
                            {s.name}
                          </SelectItem>
                        ))}
                        <SelectItem value="Not sure yet — need advice">
                          Not sure yet — need advice
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldError("service")}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => set("message", e.target.value)}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      placeholder="Tell us what is slowing your business down, or what you would like set up…"
                      className="mt-1.5 bg-white/5"
                    />
                    {fieldError("message")}
                  </div>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="clip-corner mt-6 w-full bg-blue-600 py-6 font-display text-sm tracking-wider text-white uppercase hover:bg-blue-500 sm:w-auto"
                >
                  Prepare My Request
                </Button>
                <p className="mt-3 text-sm text-slate-500">
                  * Required. Submitting prepares an email on your device —
                  nothing is sent to a server.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
