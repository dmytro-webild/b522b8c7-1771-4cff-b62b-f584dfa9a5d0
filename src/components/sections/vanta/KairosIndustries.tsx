import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Check,
  Cpu,
  Quote,
  Scale,
  ShieldAlert,
  Stethoscope,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import TiltCard3D from "@/components/sections/features/TiltCard3D";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type IndustryItem = {
  id: string;
  code: string;
  title: string;
  description: string;
  services: string[];
  ctaLabel: string;
  icon: LucideIcon;
};

const INDUSTRIES: IndustryItem[] = [
  {
    id: "contractors-home-services",
    code: "01",
    title: "Contractors & Home Services",
    description:
      "Built around your trade, service area, and estimating calendar so crews stay focused on active jobs while inbound calls and estimate requests stay covered.",
    services: [
      "AI receptionist and missed-call recovery.",
      "Estimate request intake.",
      "Appointment scheduling.",
      "Customer follow-ups.",
      "Lead management.",
    ],
    ctaLabel: "Discuss Contractor Setup",
    icon: Wrench,
  },
  {
    id: "restoration-companies",
    code: "02",
    title: "Restoration Companies",
    description:
      "Structured emergency intake that captures essential loss details around the clock, routes urgent inquiries accurately, and alerts your on-call team without blind scheduling.",
    services: [
      "24/7 emergency call intake.",
      "Water, fire, and mold inquiry routing.",
      "Emergency team notifications.",
      "Customer follow-ups.",
      "Job intake automation.",
    ],
    ctaLabel: "Discuss Restoration Setup",
    icon: ShieldAlert,
  },
  {
    id: "law-firms",
    code: "03",
    title: "Law Firms",
    description:
      "Calm, structured intake workflows aligned with your practice areas to capture new client inquiries, coordinate consultations, and reduce repetitive administrative tasks.",
    services: [
      "New client inquiry intake.",
      "Consultation scheduling.",
      "Lead qualification.",
      "Follow-up automation.",
      "Document and administrative workflows.",
    ],
    ctaLabel: "Discuss Law Firm Setup",
    icon: Scale,
  },
  {
    id: "real-estate",
    code: "04",
    title: "Real Estate",
    description:
      "Responsive lead capture and follow-up systems designed for agents, teams, and brokerages so property inquiries receive prompt replies and clean CRM tracking.",
    services: [
      "Lead capture.",
      "Property inquiry responses.",
      "Appointment scheduling.",
      "Buyer and seller follow-ups.",
      "CRM automation.",
    ],
    ctaLabel: "Discuss Real Estate Setup",
    icon: Building2,
  },
  {
    id: "medical-professional-offices",
    code: "05",
    title: "Medical & Professional Offices",
    description:
      "Organized front-desk workflows tailored to your office policies, routing incoming calls smoothly while keeping appointment inquiries and follow-ups consistent.",
    services: [
      "Appointment inquiries.",
      "Administrative automation.",
      "Call routing.",
      "Customer communication.",
      "Follow-up workflows.",
    ],
    ctaLabel: "Discuss Office Setup",
    icon: Stethoscope,
  },
  {
    id: "small-medium-businesses",
    code: "06",
    title: "Small & Medium-Sized Businesses",
    description:
      "Custom AI agents, process automation, and web systems shaped around how your company actually operates — eliminating repetitive bottlenecks without rigid templates.",
    services: [
      "Custom AI agents.",
      "Workflow automation.",
      "Website development.",
      "Customer support automation.",
      "Business process optimization.",
    ],
    ctaLabel: "Discuss Custom Setup",
    icon: Cpu,
  },
];

type KairosIndustriesProps = {
  onSelectIndustry?: (industryTitle: string) => void;
};

const KairosIndustries = ({ onSelectIndustry }: KairosIndustriesProps) => {
  const reduce = useReducedMotion() ?? false;

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 as const },
    transition: { duration: 0.8, ease: EXPO_OUT, delay },
  });

  const handleSelect = (industryTitle: string) => {
    onSelectIndustry?.(industryTitle);
  };

  return (
    <section
      aria-label="Industries We Serve"
      className="relative overflow-x-clip bg-secondary/30 py-[var(--section-space)] text-foreground"
    >
      {/* Subtle architectural atmosphere using theme tokens */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(216,219,226,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,219,226,0.04) 1px, transparent 1px)",
            backgroundSize: "clamp(3.25rem, 6vw, 5.25rem) clamp(3.25rem, 6vw, 5.25rem)",
            maskImage: "radial-gradient(ellipse 80% 72% at 50% 48%, black 18%, transparent 82%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 72% at 50% 48%, black 18%, transparent 82%)",
          }}
        />
        <div className="absolute left-[-12%] top-[16%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(155,130,243,0.12)_0%,transparent_72%)] blur-3xl" />
        <div className="absolute right-[-12%] bottom-[10%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(216,219,226,0.06)_0%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,5vw,4.5rem)]">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-[clamp(1.1rem,2vw,1.6rem)]">
            <motion.div {...fadeUp(0)} className="flex items-center gap-3">
              <div className="relative flex size-2 shrink-0 items-center justify-center">
                <div className="absolute size-2 animate-ping rounded-full bg-accent/55 motion-reduce:hidden" />
                <div className="relative size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(155,130,243,0.9)]" />
              </div>
              <div aria-hidden="true" className="h-px w-8 shrink-0 bg-gradient-to-r from-accent/80 to-transparent" />
              <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-snug tracking-[0.22em] text-accent">
                KAIROS SYSTEMS · MULTI-INDUSTRY AUTOMATION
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
                  Industries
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
                  We Serve.
                </span>
              </ColorBlockReveal>
            </h2>
          </div>

          <motion.div
            {...fadeUp(0.16)}
            className="flex max-w-[46ch] flex-col gap-3 lg:pb-2"
          >
            <p className="text-[length:var(--text-body-lg)] font-light leading-[1.68] text-muted-foreground">
              We are not limited to one niche. Kairos Systems builds customized AI
              automation and intelligent business systems tailored to each
              company&apos;s operations, customers, and needs.
            </p>
            <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.16em] text-primary/90">
              Tailored architecture · Never one-size-fits-all
            </p>
          </motion.div>
        </div>

        {/* 6 Industry Cards Grid */}
        <div className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.id}
                {...fadeUp(0.05 + (idx % 3) * 0.06)}
                className="h-full"
              >
                <TiltCard3D
                  maxTilt={4}
                  className="h-full"
                  glareColor="rgba(155, 130, 243, 0.14)"
                >
                  <article className="group relative flex h-full flex-col rounded-[var(--radius-card)] bg-gradient-to-br from-primary/24 via-border to-accent/24 p-px shadow-[0_1.75rem_4rem_-1.5rem_rgba(0,0,0,0.9)]">
                    <div className="flex h-full flex-col gap-5 rounded-[calc(var(--radius-card)-1px)] bg-card/95 p-[clamp(1.4rem,2.3vw,1.95rem)]">
                      {/* Top Icon & Code */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex size-11 items-center justify-center rounded-[var(--radius-image)] border border-primary/25 bg-secondary text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 group-hover:border-accent/45 group-hover:text-accent">
                          <Icon aria-hidden="true" className="size-5" />
                        </div>
                        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.22em] text-muted-foreground">
                          {industry.code}
                        </p>
                      </div>

                      {/* Title & Tailored Description */}
                      <div className="flex flex-col gap-2.5">
                        <h3 className="font-sans text-[length:clamp(1.2rem,1.05rem+0.55vw,1.45rem)] font-[800] uppercase leading-[1.08] tracking-[-0.015em] text-foreground [font-stretch:84%]">
                          {industry.title}
                        </h3>
                        <p className="text-[length:var(--text-small)] font-light leading-[1.64] text-muted-foreground">
                          {industry.description}
                        </p>
                      </div>

                      {/* Automation Solutions List */}
                      <ul className="flex flex-col gap-2.5 border-t border-border/80 pt-4">
                        {industry.services.map((service) => (
                          <li key={service} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/12 text-accent"
                            >
                              <Check className="size-2.5" />
                            </span>
                            <span className="text-[length:var(--text-small)] font-normal leading-[1.48] text-foreground/90">
                              {service}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Per-Industry Tailored Consultation CTA */}
                      <div className="mt-auto pt-3">
                        <a
                          href="#book-demo"
                          onClick={() => handleSelect(industry.title)}
                          className="inline-flex w-full items-center justify-between gap-2 rounded-[var(--radius-image)] border border-border bg-deep/80 px-4 py-2.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-foreground/92 transition-colors duration-300 hover:border-accent/55 hover:bg-accent/12 hover:text-foreground"
                        >
                          <span>{industry.ctaLabel}</span>
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>

        {/* Core Message & Customized Consultation Band */}
        <motion.div
          {...fadeUp(0.14)}
          className="overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-primary/30 via-border to-accent/35 p-px shadow-[0_2rem_5rem_-1.5rem_rgba(0,0,0,0.92)]"
        >
          <div className="flex flex-col gap-8 rounded-[calc(var(--radius-card)-1px)] bg-deep/95 p-[clamp(1.65rem,3.6vw,3rem)] lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-[66ch] flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <Quote aria-hidden="true" className="size-4 text-accent" />
                <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.2em] text-accent">
                  Our Core Message
                </p>
              </div>
              <blockquote className="font-serif text-[length:clamp(1.45rem,1.1rem+1.35vw,2.15rem)] font-normal italic leading-[1.3] tracking-[-0.01em] text-foreground">
                &ldquo;Every business has repetitive work, missed opportunities,
                and processes that consume valuable time. Kairos Systems builds
                intelligent automation that helps businesses operate more
                efficiently, respond faster, and scale smarter.&rdquo;
              </blockquote>
              <p className="text-[length:var(--text-small)] font-light leading-[1.6] text-muted-foreground">
                Every workflow is scoped to your business — your call volume,
                your tools, and your team&apos;s operating rules.
              </p>
            </div>

            <div className="flex min-w-0 flex-col items-stretch gap-3 lg:shrink-0 lg:items-end">
              <a
                href="#book-demo"
                onClick={() => handleSelect("")}
                className="btn-primary min-h-[3.15rem] justify-center px-6 text-[0.875rem] tracking-[0.06em]"
              >
                <span className="btn-label">Request Consultation</span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
              <a
                href="mailto:kairossystems.inquiries@gmail.com"
                className="btn-link min-w-0 max-w-full justify-center break-all text-center font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-primary hover:text-accent lg:justify-end lg:text-right"
              >
                <span className="min-w-0 break-all">kairossystems.inquiries@gmail.com</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default KairosIndustries;
