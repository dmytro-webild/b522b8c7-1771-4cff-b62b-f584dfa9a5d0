import { motion, useReducedMotion } from "motion/react";
import {
  Clock,
  PhoneMissed,
  PhoneOff,
  TimerOff,
  Voicemail,
  Check,
  Minus,
  type LucideIcon,
} from "lucide-react";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import Media from "@/components/kit/Media";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type FrictionPoint = {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const FRICTION_POINTS: FrictionPoint[] = [
  {
    id: "peak-overflow",
    index: "01",
    title: "Peak-Hour Overflow",
    description:
      "During end-of-month surges and morning dispatch rushes, phone lines stack up quickly while your office team handles active crews.",
    icon: PhoneMissed,
  },
  {
    id: "after-hours",
    index: "02",
    title: "Evenings & Weekends",
    description:
      "Homeowners and renters regularly plan moves outside standard 9-to-5 hours. Unanswered night calls turn into morning missed opportunities.",
    icon: Clock,
  },
  {
    id: "voicemail-drop",
    index: "03",
    title: "Voicemail Drop-Off",
    description:
      "People comparing moving quotes want immediate answers. When they reach voicemail, many hang up and dial the next company on the list.",
    icon: Voicemail,
  },
  {
    id: "followup-gap",
    index: "04",
    title: "Slow Follow-Up Gaps",
    description:
      "Even when a message is captured, delayed callbacks and manual spreadsheets leave warm estimate requests sitting cold.",
    icon: TimerOff,
  },
];

const COMPARISON_ROWS = [
  {
    id: "cmp-pickup",
    label: "Call Answer Timing",
    legacy: "Hold queues, busy lines, or voicemail",
    vanta: "Answered immediately, 24/7/365",
  },
  {
    id: "cmp-intake",
    label: "Move Intake Details",
    legacy: "Incomplete name and callback number only",
    vanta: "Move date, ZIPs, size, access, specialty items",
  },
  {
    id: "cmp-estimate",
    label: "Estimate Scheduling",
    legacy: "Back-and-forth phone tag the next day",
    vanta: "Booked directly onto your calendar rules",
  },
  {
    id: "cmp-followup",
    label: "Post-Call Follow-Up",
    legacy: "Manual reminders when staff find time",
    vanta: "Automated SMS & email confirmation",
  },
  {
    id: "cmp-handoff",
    label: "Urgent & Complex Moves",
    legacy: "Buried inside a generic voicemail box",
    vanta: "Rule-based escalation to your dispatch team",
  },
];

const VantaProblem = () => {
  const reduce = useReducedMotion() ?? false;

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 as const },
    transition: { duration: 0.8, ease: EXPO_OUT, delay },
  });

  return (
    <section
      aria-label="The Problem: Missed calls mean lost jobs"
      className="relative overflow-x-clip bg-deep py-[var(--section-space)] text-foreground"
    >
      {/* Subtle architectural hairline & ambient charcoal lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
        <div className="absolute left-[-12%] top-[18%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(155,130,243,0.1)_0%,transparent_72%)] blur-3xl" />
        <div className="absolute right-[-10%] bottom-[-8%] h-[30rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(216,219,226,0.06)_0%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,5vw,4.5rem)]">
        {/* Header Split with Cinematic Moving Logistics Visual */}
        <div className="grid grid-cols-1 items-end gap-[clamp(2rem,4.5vw,4rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="flex flex-col gap-[clamp(1.1rem,2vw,1.6rem)]">
            <motion.div {...fadeUp(0)} className="flex items-center gap-3">
              <PhoneOff aria-hidden="true" className="size-3.5 text-accent" />
              <div aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/80 to-transparent" />
              <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-accent">
                THE PROBLEM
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
                  Missed Calls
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
                  Mean Lost Jobs.
                </span>
              </ColorBlockReveal>
            </h2>

            <motion.p
              {...fadeUp(0.18)}
              className="max-w-[54ch] text-[length:var(--text-body-lg)] font-light leading-[1.68] text-muted-foreground"
            >
              Every moving company knows how fast revenue walks out the door when a
              customer cannot reach someone right away. The problem is rarely your
              crew — it is what happens when the phone rings while everyone is busy.
            </motion.p>
          </div>

          <motion.div
            {...fadeUp(0.14)}
            className="relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-px shadow-[0_1.75rem_4rem_-1.5rem_rgba(0,0,0,0.9)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[calc(var(--radius-card)-1px)]">
              <Media
                src="photo://sleek dark moving truck city street dusk moody lighting"
                alt="Moving truck operating on a city street at dusk representing high-demand logistics and after-hours calls"
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-center grayscale contrast-115 brightness-[0.72]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/25 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-[var(--radius-image)] border border-primary/15 bg-deep/75 px-4 py-3 backdrop-blur-md">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-foreground">
                  Dispatch Reality
                </p>
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-accent">
                  No Unanswered Lines
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Four Core Friction Cards */}
        <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
          {FRICTION_POINTS.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.article
                key={point.id}
                {...fadeUp(0.06 + idx * 0.06)}
                className="group relative flex h-full flex-col gap-5 rounded-[var(--radius-card)] border border-border bg-card/85 p-[clamp(1.35rem,2.2vw,1.75rem)] transition-colors duration-300 hover:border-primary/35 hover:bg-card"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-10 items-center justify-center rounded-[var(--radius-image)] border border-primary/20 bg-secondary text-primary transition-colors duration-300 group-hover:border-accent/45 group-hover:text-accent">
                    <Icon aria-hidden="true" className="size-4" />
                  </div>
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.2em] text-muted-foreground">
                    {point.index}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3 className="font-sans text-[length:clamp(1.05rem,0.95rem+0.35vw,1.2rem)] font-[700] uppercase leading-[1.2] tracking-[-0.01em] text-foreground [font-stretch:88%]">
                    {point.title}
                  </h3>
                  <p className="text-[length:var(--text-small)] font-light leading-[1.62] text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Grounded Operational Comparison Matrix (Zero Invented Stats) */}
        <motion.div
          {...fadeUp(0.12)}
          className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card/75"
        >
          <div className="grid grid-cols-1 border-b border-border bg-secondary/70 px-5 py-3.5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.05fr)] md:gap-6 md:px-7">
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Workflow Stage
            </p>
            <p className="hidden font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-muted-foreground md:block">
              Voicemail / Basic Answering
            </p>
            <p className="hidden font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-accent md:block">
              Vanta AI Receptionist
            </p>
          </div>

          <div className="divide-y divide-border/80">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-1 gap-3 px-5 py-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.05fr)] md:items-center md:gap-6 md:px-7"
              >
                <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                  {row.label}
                </p>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground md:hidden">
                    Voicemail / Basic Answering
                  </p>
                  <div className="flex items-start gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
                    <Minus aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/70" />
                    <span>{row.legacy}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-accent md:hidden">
                    Vanta AI Receptionist
                  </p>
                  <div className="flex items-start gap-2.5 text-[length:var(--text-small)] text-foreground/95">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{row.vanta}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VantaProblem;
