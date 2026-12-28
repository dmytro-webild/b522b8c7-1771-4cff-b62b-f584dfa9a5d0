import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CalendarCheck2,
  ClipboardCheck,
  PhoneCall,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import TiltCard3D from "@/components/sections/features/TiltCard3D";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type SolutionPillar = {
  id: string;
  code: string;
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
};

const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: "solution-reception",
    code: "01",
    title: "24/7 Moving Reception",
    description:
      "Answers every call immediately with natural conversation pacing, handling residential, commercial, local, and long-distance inquiries around the clock.",
    points: ["Instant pickup", "Natural voice pacing", "After-hours ready"],
    icon: PhoneCall,
  },
  {
    id: "solution-qualify",
    code: "02",
    title: "Smart Lead Qualification",
    description:
      "Collects the details estimators actually need — target move date, origin and destination ZIP codes, home size, stair or elevator access, and specialty items.",
    points: ["Move-size intake", "Access & packing notes", "ZIP & route checks"],
    icon: ClipboardCheck,
  },
  {
    id: "solution-booking",
    code: "03",
    title: "Estimate Booking & Routing",
    description:
      "Schedules walkthroughs or callback windows inside your defined rules, triggers instant confirmations, and escalates urgent jobs straight to your staff.",
    points: ["Calendar scheduling", "Automated follow-ups", "Human handoff"],
    icon: CalendarCheck2,
  },
];

const VantaSolution = () => {
  const reduce = useReducedMotion() ?? false;

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 as const },
    transition: { duration: 0.8, ease: EXPO_OUT, delay },
  });

  return (
    <section
      aria-label="Our Solution: Intelligent AI receptionists"
      className="relative overflow-x-clip bg-background/32 py-[var(--section-space)] text-foreground"
    >
      {/* Subtle silver/purple architectural atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(216,219,226,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,219,226,0.04) 1px, transparent 1px)",
            backgroundSize: "clamp(3.25rem, 6vw, 5.25rem) clamp(3.25rem, 6vw, 5.25rem)",
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 45%, black 18%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 45%, black 18%, transparent 80%)",
          }}
        />
        <div className="absolute right-[-12%] top-[14%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(155,130,243,0.14)_0%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,5vw,4.5rem)]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-[clamp(1.1rem,2vw,1.6rem)]">
            <motion.div {...fadeUp(0)} className="flex items-center gap-3">
              <div className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(155,130,243,0.9)]" />
              <div aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/80 to-transparent" />
              <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-accent">
                OUR SOLUTION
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
                  Intelligent AI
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
                  Receptionists.
                </span>
              </ColorBlockReveal>
            </h2>
          </div>

          <motion.p
            {...fadeUp(0.16)}
            className="max-w-[46ch] text-[length:var(--text-body-lg)] font-light leading-[1.68] text-muted-foreground lg:pb-2"
          >
            Vanta deploys dedicated AI voice receptionists configured around your
            service area, schedule windows, and dispatch rules. Built to catch
            every call your team cannot reach — never to get in the way of a
            human conversation.
          </motion.p>
        </div>

        {/* Three Sleek 3D Tilt Pillars */}
        <div className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-3">
          {SOLUTION_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div key={pillar.id} {...fadeUp(0.08 + idx * 0.08)} className="h-full">
                <TiltCard3D maxTilt={5} className="h-full" glareColor="rgba(155, 130, 243, 0.16)">
                  <div className="relative h-full rounded-[var(--radius-card)] bg-gradient-to-br from-primary/28 via-border to-accent/25 p-px shadow-[0_1.75rem_4rem_-1.5rem_rgba(0,0,0,0.92)]">
                    <div className="relative flex h-full flex-col gap-6 rounded-[calc(var(--radius-card)-1px)] bg-card/95 p-[clamp(1.5rem,2.6vw,2.2rem)]">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex size-11 items-center justify-center rounded-[var(--radius-image)] border border-primary/25 bg-secondary text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                          <Icon aria-hidden="true" className="size-5" />
                        </div>
                        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.22em] text-muted-foreground">
                          {pillar.code}
                        </p>
                      </div>

                      <div className="flex flex-col gap-3">
                        <h3 className="font-sans text-[length:clamp(1.35rem,1.1rem+0.9vw,1.8rem)] font-[800] uppercase leading-[1.06] tracking-[-0.015em] text-foreground [font-stretch:84%]">
                          {pillar.title}
                        </h3>
                        <p className="text-[length:var(--text-body)] font-light leading-[1.68] text-muted-foreground">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="mt-auto flex flex-wrap gap-2 border-t border-border/80 pt-4">
                        {pillar.points.map((point) => (
                          <p
                            key={point}
                            className="rounded-full border border-border bg-deep/70 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-primary/90"
                          >
                            {point}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>

        {/* Transparent Boundary & Human Handoff Statement */}
        <motion.div
          {...fadeUp(0.14)}
          className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-border bg-secondary/55 px-[clamp(1.35rem,3vw,2.5rem)] py-[clamp(1.4rem,2.6vw,2rem)] lg:flex-row lg:items-center"
        >
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-image)] border border-accent/35 bg-accent/12 text-accent">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </div>
            <div className="flex max-w-[56ch] flex-col gap-1">
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-foreground">
                Your Rules. Immediate Human Handoff.
              </p>
              <p className="text-[length:var(--text-small)] font-light leading-[1.62] text-muted-foreground">
                If a caller asks for a person, raises a complex move request, or calls with an urgent same-day issue, Vanta collects key details and routes them straight to your team — no blind promises, no guesswork.
              </p>
            </div>
          </div>

          <Link
            to="/objection-handling"
            className="btn-link inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-primary hover:text-accent"
          >
            <span>Objection Handling</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default VantaSolution;
