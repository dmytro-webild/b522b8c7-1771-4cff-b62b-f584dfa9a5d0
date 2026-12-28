import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import LightRaysCenterBackground from "@/components/backgrounds/LightRaysCenterBackground";
import AiNeuralCore3D from "@/components/sections/features/AiNeuralCore3D";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const CAPABILITY_STRIP = [
  { id: "cap-247", label: "24/7 Call Coverage" },
  { id: "cap-moving", label: "Built for Moving Companies" },
  { id: "cap-qualify", label: "Lead Qualification" },
  { id: "cap-schedule", label: "Estimate Scheduling" },
  { id: "cap-followup", label: "Automated Follow-Ups" },
];

type VantaHeroProps = {
  introDelay?: number;
  className?: string;
};

const VantaHero = ({ introDelay = 0.2, className }: VantaHeroProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "14%"]);
  const coreY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -32]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], reduce ? [1, 1] : [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      aria-label="VANTA AUTOMATION Hero"
      className={cn(
        "relative flex min-h-svh flex-col justify-between overflow-x-clip bg-background/25 text-foreground",
        className,
      )}
    >
      {/* Cinematic obsidian architectural backdrop with metallic silver & subtle purple lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 -bottom-16 will-change-transform"
        >
          <Media
            src="https://img.b2bpic.net/free-photo/dark-fantasy-scene_23-2151136154.jpg"
            alt="Dark fantasy scene"
            decoding="async"
            className="size-full object-cover object-center opacity-[0.14] grayscale contrast-125"
          />
        </motion.div>

        {/* Subtle pulsing architectural light rays above the hero */}
        <LightRaysCenterBackground
          fullHeight
          className="absolute inset-0 z-0 opacity-[0.42] [mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)]"
        />

        {/* Precision architectural grid */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(216,219,226,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,219,226,0.045) 1px, transparent 1px)",
            backgroundSize: "clamp(3.5rem, 6vw, 5.5rem) clamp(3.5rem, 6vw, 5.5rem)",
            maskImage: "radial-gradient(ellipse 82% 72% at 60% 42%, black 22%, transparent 82%)",
            WebkitMaskImage: "radial-gradient(ellipse 82% 72% at 60% 42%, black 22%, transparent 82%)",
          }}
        />

        {/* Deep radial depth vignettes */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_72%_44%,rgba(155,130,243,0.14)_0%,rgba(6,6,8,0.08)_52%,rgba(6,6,8,0.58)_100%)]" />
        <div className="absolute right-[-12%] top-[4%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(155,130,243,0.18)_0%,rgba(88,68,170,0.06)_45%,transparent_72%)] blur-3xl" />
        <div className="absolute left-[-10%] bottom-[-8%] h-[32rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(218,192,134,0.08)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-deep/75 via-deep/35 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-deep/70 to-transparent" />
      </div>

      {/* Main Hero Grid */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative mx-auto flex w-[var(--container)] flex-1 items-center pb-[clamp(2.5rem,5vh,4rem)] pt-[clamp(6.75rem,12vh,9.5rem)]"
      >
        <div className="grid w-full grid-cols-1 items-center gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)]">
          {/* Left Column — Headline & Conversion Actions */}
          <div className="flex min-w-0 flex-col gap-[clamp(1.35rem,2.4vw,2rem)]">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EXPO_OUT, delay: introDelay }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="relative flex size-2 items-center justify-center">
                <div className="absolute size-2 animate-ping rounded-full bg-accent/55 motion-reduce:hidden" />
                <div className="relative size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(155,130,243,0.9)]" />
              </div>
              <div aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/80 to-primary/40" />
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-none tracking-[0.22em] text-muted-foreground">
                <span className="text-foreground">VANTA AUTOMATION</span>
                <span className="mx-2 text-accent/70">/</span>
                KAIROS SYSTEMS LLC
              </p>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.08 }}
              className="flex flex-col text-[length:clamp(3.15rem,1.9rem+5.2vw,6.25rem)] leading-[0.88] tracking-[-0.025em] [overflow-wrap:anywhere]"
            >
              <span className="font-sans font-[800] uppercase text-foreground [font-stretch:80%]">
                Never Miss
              </span>
              <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text pr-[0.08em] font-serif font-normal italic uppercase tracking-[-0.01em] text-transparent [font-stretch:100%]">
                an Opportunity
              </span>
              <span className="font-sans font-[800] uppercase text-foreground/95 [font-stretch:80%]">
                Again.
              </span>
            </motion.h1>

            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: EXPO_OUT, delay: introDelay + 0.2 }}
              className="h-px w-24 origin-left bg-gradient-to-r from-primary/80 via-accent/70 to-transparent"
            />

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EXPO_OUT, delay: introDelay + 0.24 }}
              className="max-w-[50ch] text-[length:var(--text-body-lg)] font-light leading-[1.68] text-muted-foreground"
            >
              Intelligent AI receptionists engineered exclusively for{" "}
              <span className="font-medium text-foreground">moving companies</span>.
              Answer inbound calls 24/7, capture and qualify every lead, schedule
              estimates, and automate follow-ups — with zero voicemail drop-off.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EXPO_OUT, delay: introDelay + 0.34 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <a
                href="#book-demo"
                className="btn-primary min-h-[3.1rem] px-6 text-[0.875rem] tracking-[0.06em]"
              >
                <span className="btn-label">Book Your Free Demo</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href="#demo"
                className="btn-secondary min-h-[3.1rem] border border-border bg-card/55 px-6 text-[0.875rem] tracking-[0.06em] text-foreground backdrop-blur-md hover:border-primary/55 hover:bg-card"
              >
                <Play aria-hidden="true" className="size-3.5 text-accent" />
                <span className="btn-label">Interactive AI Demo</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column — Live WebGL 3D Holographic AI Voice Core */}
          <motion.div
            style={{ y: coreY }}
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, ease: EXPO_OUT, delay: introDelay + 0.16 }}
            className="relative mx-auto flex w-full max-w-[33rem] flex-col items-center will-change-transform"
          >
            <div className="relative aspect-square w-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(216,219,226,0.12)_0%,rgba(155,130,243,0.14)_45%,transparent_72%)] blur-2xl"
              />
              <AiNeuralCore3D
                activeIndex={0}
                ariaLabel="Interactive 3D holographic voice core representing Vanta Automation AI receptionists"
                className="size-full"
              />

              {/* Subtle architectural HUD callouts */}
              <div className="pointer-events-none absolute left-1 top-6 rounded-[var(--radius-image)] border border-primary/20 bg-deep/70 px-3 py-2 backdrop-blur-md sm:left-3">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-accent">
                  Voice Reception
                </p>
                <p className="mt-0.5 font-mono text-[length:var(--text-small)] font-semibold text-foreground">
                  24 / 7 / 365
                </p>
              </div>

              <div className="pointer-events-none absolute bottom-6 right-1 rounded-[var(--radius-image)] border border-accent/25 bg-deep/70 px-3 py-2 text-right backdrop-blur-md sm:right-3">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Core Workflow
                </p>
                <p className="mt-0.5 font-mono text-[length:var(--text-small)] font-semibold text-foreground">
                  Answer · Qualify · Book
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Capability Bar */}
      <div className="relative border-t border-border/80 bg-deep/65 backdrop-blur-md">
        <div className="mx-auto flex w-[var(--container)] flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {CAPABILITY_STRIP.map((item) => (
              <div key={item.id} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1 rounded-full bg-accent/80" />
                <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
          <a
            href="#problem"
            aria-label="Scroll to The Problem section"
            className="hidden items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground lg:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown aria-hidden="true" className="size-3.5 text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default VantaHero;
