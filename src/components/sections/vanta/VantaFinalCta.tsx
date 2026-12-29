import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Globe, Mail, ShieldCheck } from "lucide-react";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const INDUSTRY_OPTIONS = [
  "Contractors & Home Services",
  "Restoration Companies",
  "Law Firms",
  "Real Estate",
  "Medical & Professional Offices",
  "Small & Medium-Sized Businesses",
  "Moving & Logistics",
  "Other Industry",
] as const;

const DEMO_EXPECTATIONS = [
  "Discovery conversation tailored to your specific workflows and customer inquiries",
  "Review of your service rules, scheduling logic, and human escalation path",
  "Custom automation scope — never a one-size-fits-all template or inflated claims",
];

type VantaFinalCtaProps = {
  selectedIndustry?: string;
  selectionCount?: number;
};

const VantaFinalCta = ({
  selectedIndustry = "",
  selectionCount = 0,
}: VantaFinalCtaProps) => {
  const form = useSiteForm();
  const formId = useId();
  const reduce = useReducedMotion() ?? false;
  const [industry, setIndustry] = useState(selectedIndustry);

  useEffect(() => {
    if (selectedIndustry) {
      setIndustry(selectedIndustry);
    }
  }, [selectedIndustry, selectionCount]);

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 as const },
    transition: { duration: 0.8, ease: EXPO_OUT, delay },
  });

  return (
    <section
      aria-label="Request a Customized Automation Consultation"
      className="relative overflow-x-clip bg-background/32 py-[var(--section-space)] text-foreground"
    >
      {/* Subtle architectural background & purple/silver glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[38rem] w-[62rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(155,130,243,0.14)_0%,rgba(216,219,226,0.04)_46%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto w-[var(--container)]">
        <div className="liquid-glass-strong overflow-hidden">
          <div className="grid grid-cols-1 gap-[clamp(2.5rem,5vw,4.5rem)] p-[clamp(1.65rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
            {/* Left Copy Column */}
            <div className="flex flex-col gap-[clamp(1.4rem,2.4vw,2rem)]">
              <motion.div {...fadeUp(0)} className="flex items-center gap-3">
                <div className="relative flex size-2 items-center justify-center">
                  <div className="absolute size-2 animate-ping rounded-full bg-accent/55 motion-reduce:hidden" />
                  <div className="relative size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(155,130,243,0.9)]" />
                </div>
                <div aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/80 to-transparent" />
                <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-accent">
                  VANTA AUTOMATION · KAIROS SYSTEMS
                </p>
              </motion.div>

              <h2 className="flex flex-col text-[length:clamp(2.75rem,1.7rem+4vw,4.85rem)] leading-[0.88] tracking-[-0.025em] [overflow-wrap:anywhere]">
                <ColorBlockReveal
                  flow
                  direction="right"
                  colorClassName="bg-primary"
                  delay={0.06}
                  className="w-fit max-w-full"
                  contentClassName="block pb-[0.06em]"
                >
                  <span className="font-sans font-[800] uppercase text-foreground [font-stretch:80%]">
                    Book Your
                  </span>
                </ColorBlockReveal>
                <ColorBlockReveal
                  flow
                  direction="right"
                  colorClassName="bg-accent"
                  delay={0.16}
                  className="w-fit max-w-full"
                  contentClassName="block pb-[0.08em]"
                >
                  <span className="bg-gradient-to-r from-primary via-foreground to-accent bg-clip-text pr-[0.1em] font-serif font-normal italic uppercase tracking-[-0.01em] text-transparent [font-stretch:100%]">
                    Consultation.
                  </span>
                </ColorBlockReveal>
              </h2>

              <motion.p
                {...fadeUp(0.14)}
                className="max-w-[44ch] text-[length:var(--text-body-lg)] font-light leading-[1.68] text-muted-foreground"
              >
                Request a customized automation consultation or live demo built
                around your company&apos;s operations. Every system is tailored
                to how your business handles calls, leads, scheduling, and
                internal workflows.
              </motion.p>

              <motion.ul {...fadeUp(0.2)} className="flex flex-col gap-3 pt-1">
                {DEMO_EXPECTATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#dac086]/45 bg-[#dac086]/12 text-[#e8d5a8]">
                      <Check aria-hidden="true" className="size-3" />
                    </div>
                    <p className="text-[length:var(--text-small)] font-light leading-[1.58] text-foreground/88">
                      {item}
                    </p>
                  </li>
                ))}
              </motion.ul>

              <motion.div
                {...fadeUp(0.26)}
                className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-5"
              >
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Direct Inquiries · Kairos Systems LLC
                </p>
                <a
                  href="mailto:kairossystems.inquiries@gmail.com"
                  className="inline-flex w-fit items-center gap-2 text-[length:var(--text-small)] font-medium text-primary transition-colors hover:text-[#e8d5a8]"
                >
                  <Mail aria-hidden="true" className="size-4 text-[#e8d5a8]" />
                  <span>kairossystems.inquiries@gmail.com</span>
                </a>
                <a
                  href="https://vantaautomation.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 text-[length:var(--text-small)] font-medium text-primary transition-colors hover:text-[#e8d5a8]"
                >
                  <Globe aria-hidden="true" className="size-4 text-[#e8d5a8]" />
                  <span>vantaautomation.io</span>
                </a>
              </motion.div>
            </div>

            {/* Right Form Column */}
            <motion.form
              {...fadeUp(0.16)}
              onSubmit={form.onSubmit}
              className="liquid-glass-subtle flex flex-col gap-5 overflow-hidden p-[clamp(1.35rem,2.6vw,2.2rem)]"
            >
              {form.honeypot}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-name`}
                    className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    Full Name *
                  </label>
                  <input
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="min-h-[2.75rem] w-full rounded-[var(--radius-image)] border border-white/15 bg-white/[0.045] px-3.5 text-[length:var(--text-small)] text-foreground outline-none backdrop-blur-md transition-colors placeholder:text-muted-foreground/60 focus:border-[#dac086]/65 focus:bg-white/[0.07]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-company`}
                    className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    Business / Company *
                  </label>
                  <input
                    id={`${formId}-company`}
                    name="company"
                    type="text"
                    required
                    placeholder="Your company name"
                    className="min-h-[2.75rem] w-full rounded-[var(--radius-image)] border border-white/15 bg-white/[0.045] px-3.5 text-[length:var(--text-small)] text-foreground outline-none backdrop-blur-md transition-colors placeholder:text-muted-foreground/60 focus:border-[#dac086]/65 focus:bg-white/[0.07]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-email`}
                    className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    Work Email *
                  </label>
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    required
                    placeholder=""
                    className="min-h-[2.75rem] w-full rounded-[var(--radius-image)] border border-white/15 bg-white/[0.045] px-3.5 text-[length:var(--text-small)] text-foreground outline-none backdrop-blur-md transition-colors placeholder:text-muted-foreground/60 focus:border-[#dac086]/65 focus:bg-white/[0.07]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${formId}-phone`}
                    className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    Phone Number *
                  </label>
                  <input
                    id={`${formId}-phone`}
                    name="phone"
                    type="tel"
                    required
                    placeholder=""
                    className="min-h-[2.75rem] w-full rounded-[var(--radius-image)] border border-white/15 bg-white/[0.045] px-3.5 text-[length:var(--text-small)] text-foreground outline-none backdrop-blur-md transition-colors placeholder:text-muted-foreground/60 focus:border-[#dac086]/65 focus:bg-white/[0.07]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${formId}-industry`}
                  className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-muted-foreground"
                >
                  Industry *
                </label>
                <select
                  id={`${formId}-industry`}
                  name="industry"
                  required
                  value={industry}
                  onChange={(event) => setIndustry(event.target.value)}
                  className="min-h-[2.75rem] w-full rounded-[var(--radius-image)] border border-white/15 bg-white/[0.045] px-3.5 text-[length:var(--text-small)] text-foreground outline-none backdrop-blur-md transition-colors focus:border-[#dac086]/65 focus:bg-white/[0.07]"
                >
                  <option value="" disabled className="bg-card text-muted-foreground">
                    Select your industry
                  </option>
                  {INDUSTRY_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-card text-foreground">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${formId}-message`}
                  className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-muted-foreground"
                >
                  What would you like to automate?
                </label>
                <textarea
                  id={`${formId}-message`}
                  name="message"
                  rows={3}
                  placeholder="Share your call volume, repetitive workflows, scheduling needs, or custom system goals..."
                  className="w-full resize-none rounded-[var(--radius-image)] border border-white/15 bg-white/[0.045] px-3.5 py-2.5 text-[length:var(--text-small)] text-foreground outline-none backdrop-blur-md transition-colors placeholder:text-muted-foreground/60 focus:border-[#dac086]/65 focus:bg-white/[0.07]"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary min-h-[3.2rem] w-full justify-center text-[0.875rem] tracking-[0.06em] disabled:opacity-70"
                >
                  <span className="btn-label">
                    {form.sending
                      ? "Sending Request..."
                      : form.sent
                        ? "Consultation Request Received"
                        : form.failed
                          ? "Not Sent — Try Again"
                          : "Request Custom Consultation"}
                  </span>
                  {!form.sending && !form.sent && <ArrowRight aria-hidden="true" className="size-4" />}
                </button>

                {form.sent && (
                  <p
                    role="status"
                    className="liquid-glass-subtle rounded-[var(--radius-image)] px-3.5 py-2.5 text-[length:var(--text-small)] text-foreground"
                  >
                    Thank you. Your consultation request has been received by Kairos Systems. We will follow up shortly.
                  </p>
                )}

                {form.failed && (
                  <p
                    role="alert"
                    className="rounded-[var(--radius-image)] border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-[length:var(--text-small)] text-foreground"
                  >
                    {form.error || "Your request could not be sent right now. Please try again or email kairossystems.inquiries@gmail.com."}
                  </p>
                )}

                <div className="flex items-center gap-2 text-[0.75rem] text-muted-foreground">
                  <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0 text-[#e8d5a8]" />
                  <span>No obligation. Every automation system is tailored to your operations.</span>
                </div>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VantaFinalCta;
