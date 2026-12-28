import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Cpu, FileCheck2, PhoneIncoming, type LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type PipelineStep = {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  meta: string;
};

const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: "step-call",
    step: "01",
    title: "Call",
    subtitle: "Inbound Moving Inquiry",
    description:
      "A customer dials your existing moving line — during rush hour, while crews are loading, or after closing time.",
    icon: PhoneIncoming,
    meta: "Existing Number Forwarded",
  },
  {
    id: "step-ai",
    step: "02",
    title: "AI Response",
    subtitle: "Qualify & Schedule",
    description:
      "Vanta answers right away, speaks naturally, gathers move date, addresses, home size, and packing needs, and books an estimate or escalates urgent calls.",
    icon: Cpu,
    meta: "Rule-Guided Conversation",
  },
  {
    id: "step-lead",
    step: "03",
    title: "Captured Lead",
    subtitle: "Summary & Follow-Up",
    description:
      "Your team receives a clean structured lead brief with transcript, calendar booking, instant customer confirmation, and automated follow-up.",
    icon: FileCheck2,
    meta: "Inbox, SMS & CRM Ready",
  },
];

const SAMPLE_PAYLOAD_FIELDS = [
  { key: "move_type", label: "Move Type", value: "Local Residential · 3 BR" },
  { key: "route", label: "Route", value: "Austin, TX 78704 → 78745" },
  { key: "target_date", label: "Target Date", value: "Next Month · Flexible Weekend" },
  { key: "access", label: "Access & Notes", value: "2nd floor stairs · Upright piano" },
  { key: "estimate", label: "Estimate Slot", value: "Virtual Walkthrough · Thu 10:00 AM" },
  { key: "follow_up", label: "Automation", value: "SMS Confirmation + Reminder Sent" },
];

const VantaHowItWorks = () => {
  const reduce = useReducedMotion() ?? false;

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 as const },
    transition: { duration: 0.8, ease: EXPO_OUT, delay },
  });

  return (
    <section
      aria-label="How It Works: Call to AI Response to Captured Lead"
      className="relative overflow-x-clip bg-deep/55 py-[var(--section-space)] text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
        <div className="absolute left-1/2 top-[35%] h-[30rem] w-[58rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(155,130,243,0.11)_0%,rgba(216,219,226,0.04)_45%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,5vw,4.5rem)]">
        {/* Heading */}
        <div className="flex flex-col items-start gap-[clamp(1.1rem,2vw,1.6rem)]">
          <motion.div {...fadeUp(0)} className="flex items-center gap-3">
            <div className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(155,130,243,0.9)]" />
            <div aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/80 to-transparent" />
            <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-accent">
              HOW IT WORKS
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
                Call → AI Response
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
                → Captured Lead.
              </span>
            </ColorBlockReveal>
          </h2>
        </div>

        {/* 3-Stage Architectural Flow */}
        <div className="relative grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-3 lg:gap-7">
          {/* Desktop connecting signal line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-[4.15rem] hidden h-px bg-gradient-to-r from-primary/20 via-accent/60 to-primary/20 lg:block"
          />

          {PIPELINE_STEPS.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.article
                key={stage.id}
                {...fadeUp(0.08 + idx * 0.1)}
                className="relative flex h-full flex-col gap-5 rounded-[var(--radius-card)] border border-border bg-card/90 p-[clamp(1.5rem,2.6vw,2.1rem)] shadow-[0_1.5rem_3.5rem_-1.5rem_rgba(0,0,0,0.88)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-12 items-center justify-center rounded-full border border-primary/25 bg-deep text-primary shadow-[0_0_24px_-8px_rgba(155,130,243,0.5)]">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.2em] text-accent">
                      Step {stage.step}
                    </p>
                    {idx < PIPELINE_STEPS.length - 1 && (
                      <ArrowRight aria-hidden="true" className="hidden size-3.5 text-muted-foreground lg:block" />
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted-foreground">
                    {stage.subtitle}
                  </p>
                  <h3 className="font-sans text-[length:clamp(1.6rem,1.25rem+1.1vw,2.15rem)] font-[800] uppercase leading-[1] tracking-[-0.015em] text-foreground [font-stretch:82%]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-[length:var(--text-body)] font-light leading-[1.66] text-muted-foreground">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-auto border-t border-border/80 pt-3.5">
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-primary/85">
                    {stage.meta}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Structured Lead Output Preview */}
        <motion.div
          {...fadeUp(0.16)}
          className="overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-primary/25 via-border to-accent/30 p-px shadow-[0_1.75rem_4rem_-1.5rem_rgba(0,0,0,0.92)]"
        >
          <div className="rounded-[calc(var(--radius-card)-1px)] bg-[#0b0b0f] p-[clamp(1.35rem,2.8vw,2.2rem)]">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden="true" className="size-4 text-accent" />
                <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-foreground">
                  Captured Lead Brief
                </p>
              </div>
              <p className="rounded-full border border-border bg-secondary/70 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
                Illustrative Sample Output
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_PAYLOAD_FIELDS.map((field) => (
                <div
                  key={field.key}
                  className={cn(
                    "rounded-[var(--radius-image)] border border-border/85 bg-card/75 px-4 py-3",
                  )}
                >
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {field.label}
                  </p>
                  <p className="mt-1 text-[length:var(--text-small)] font-medium text-foreground">
                    {field.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VantaHowItWorks;
