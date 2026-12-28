import { motion, useReducedMotion } from "motion/react";
import {
  CalendarClock,
  FileText,
  Globe,
  Headphones,
  Layers,
  MessageSquareCheck,
  PhoneForwarded,
  Repeat,
  Truck,
  type LucideIcon,
} from "lucide-react";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type FeatureItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const CORE_FEATURES: FeatureItem[] = [
  {
    id: "feat-answer",
    title: "24/7 Instant Answering",
    description:
      "Every incoming call is picked up day, night, weekends, and holidays without putting prospects on hold.",
    icon: Headphones,
  },
  {
    id: "feat-qualify",
    title: "Move-Specific Intake",
    description:
      "Asks the exact questions moving estimators rely on — home size, route, dates, stairs, elevator access, and packing.",
    icon: Truck,
  },
  {
    id: "feat-schedule",
    title: "Estimate Scheduling",
    description:
      "Books virtual or in-home walkthroughs directly inside your approved calendar availability windows.",
    icon: CalendarClock,
  },
  {
    id: "feat-sms",
    title: "Instant Confirmations",
    description:
      "Dispatches polite SMS and email confirmations right after the call so callers know their request is locked in.",
    icon: MessageSquareCheck,
  },
  {
    id: "feat-followup",
    title: "Automated Follow-Ups",
    description:
      "Keeps warm leads engaged with timely reminders and check-ins so estimate inquiries do not quietly expire.",
    icon: Repeat,
  },
  {
    id: "feat-routing",
    title: "Local & Long-Distance Logic",
    description:
      "Separates local hourly moves, interstate relocations, commercial jobs, and storage requests automatically.",
    icon: Layers,
  },
  {
    id: "feat-handoff",
    title: "Human Dispatch Escalation",
    description:
      "Transfers or flags urgent, same-day, or high-complexity jobs directly to your on-call coordinator.",
    icon: PhoneForwarded,
  },
  {
    id: "feat-transcripts",
    title: "Full Transcripts & Briefs",
    description:
      "Delivers clean written summaries and call records straight to your email or connected CRM workflow.",
    icon: FileText,
  },
  {
    id: "feat-multilang",
    title: "Service-Area Precision",
    description:
      "Verifies origin and destination ZIP codes against the territories and truck schedules you choose to serve.",
    icon: Globe,
  },
];

const BENEFITS = [
  {
    id: "ben-afterhours",
    label: "01",
    title: "Capture After-Hours Demand",
    description:
      "Turn evening and weekend inquiries into structured, qualified estimate opportunities ready for morning review.",
  },
  {
    id: "ben-dispatch",
    label: "02",
    title: "Protect Dispatch Focus",
    description:
      "Let your office team manage active trucks, crews, and billing while routine intake calls run smoothly in parallel.",
  },
  {
    id: "ben-consistency",
    label: "03",
    title: "Consistent Intake on Every Call",
    description:
      "No rushed notes or forgotten questions — every prospect receives the same calm, thorough experience.",
  },
  {
    id: "ben-scale",
    label: "04",
    title: "Handle Seasonal Surges",
    description:
      "End-of-month spikes and peak moving season stop turning into jammed phone lines and lost callbacks.",
  },
];

const VantaFeatures = () => {
  const reduce = useReducedMotion() ?? false;

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.14 as const },
    transition: { duration: 0.8, ease: EXPO_OUT, delay },
  });

  return (
    <section
      aria-label="Benefits and Features"
      className="relative overflow-x-clip bg-background/32 py-[var(--section-space)] text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
        <div className="absolute left-[-14%] top-[30%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(155,130,243,0.12)_0%,transparent_72%)] blur-3xl" />
        <div className="absolute right-[-12%] bottom-[8%] h-[32rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(216,219,226,0.06)_0%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,5vw,4.5rem)]">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-[clamp(1.1rem,2vw,1.6rem)]">
            <motion.div {...fadeUp(0)} className="flex items-center gap-3">
              <div className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(155,130,243,0.9)]" />
              <div aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/80 to-transparent" />
              <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-accent">
                BENEFITS &amp; FEATURES
              </p>
            </motion.div>

            <h2 className="flex flex-col text-[length:clamp(2.85rem,1.75rem+4.1vw,5.25rem)] leading-[0.9] tracking-[-0.02em] [overflow-wrap:anywhere]">
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-primary"
                delay={0.06}
                className="w-fit max-w-full"
                contentClassName="block pb-[0.06em]"
              >
                <span className="font-sans font-[800] uppercase text-foreground [font-stretch:80%]">
                  Built for Real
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
                  Moving Operations.
                </span>
              </ColorBlockReveal>
            </h2>
          </div>

          <motion.p
            {...fadeUp(0.16)}
            className="max-w-[44ch] text-[length:var(--text-body-lg)] font-light leading-[1.68] text-muted-foreground lg:pb-2"
          >
            Purpose-built capabilities designed around the workflows moving
            companies run every day — no bloat, no gimmicks, no guesswork.
          </motion.p>
        </div>

        {/* 4 Key Operational Benefits */}
        <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              {...fadeUp(0.05 + idx * 0.06)}
              className="flex flex-col gap-3 border-t border-primary/25 pt-5"
            >
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.2em] text-accent">
                {benefit.label}
              </p>
              <h3 className="font-sans text-[length:clamp(1.05rem,0.95rem+0.35vw,1.25rem)] font-[700] uppercase leading-[1.18] tracking-[-0.01em] text-foreground [font-stretch:88%]">
                {benefit.title}
              </h3>
              <p className="text-[length:var(--text-small)] font-light leading-[1.62] text-muted-foreground">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 9 Feature Grid framed in charcoal & hairline metallic silver */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.id}
                {...fadeUp(0.04 + (idx % 3) * 0.05)}
                className="group flex flex-col gap-4 rounded-[var(--radius-card)] border border-border bg-card/80 p-[clamp(1.25rem,2vw,1.65rem)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-card"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-image)] border border-primary/20 bg-secondary text-primary transition-colors duration-300 group-hover:border-accent/45 group-hover:bg-accent/15 group-hover:text-accent">
                    <Icon aria-hidden="true" className="size-4" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-border transition-colors duration-300 group-hover:bg-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-sans text-[length:clamp(1rem,0.92rem+0.3vw,1.125rem)] font-[700] uppercase leading-[1.2] tracking-[-0.01em] text-foreground [font-stretch:90%]">
                    {feature.title}
                  </h3>
                  <p className="text-[length:var(--text-small)] font-light leading-[1.6] text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VantaFeatures;
