import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  MessageSquareQuote,
  PhoneCall,
  Scale,
  ShieldAlert,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import JetexTitle from "@/components/kit/JetexTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type ObjectionItem = {
  id: string;
  number: string;
  category: string;
  quote: string;
  warning?: string;
  answer: string;
  takeawayLabel: string;
  takeaway: string;
  icon: LucideIcon;
  accentTone: "accent" | "violet";
};

const OBJECTION_ITEMS: ObjectionItem[] = [
  {
    id: "objection-01",
    number: "01",
    category: "Live Proof & Limits",
    quote: "I'm not letting a robot talk to my customers. They'll hang up on it.",
    answer:
      "Some of them will, and cheap robotic voices do lose calls. That's why the pitch is a live test on their own line, not a description. And be straight about the limit: it should hand off to a human the moment someone asks, and it can't handle every call. The comparison isn't AI against a perfect receptionist, it's AI against voicemail at 9pm.",
    takeawayLabel: "The real comparison",
    takeaway: "AI against voicemail at 9pm — not AI against a perfect receptionist.",
    icon: PhoneCall,
    accentTone: "violet",
  },
  {
    id: "objection-02",
    number: "02",
    category: "Existing Coverage",
    quote: "We already have an answering service.",
    answer:
      "Then ask what it actually does. Most take a message. The question to put to them is how many of last month's messages turned into booked jobs, and let them go quiet. If they can't answer, that's the opening. Do not claim a conversion figure, because I have no reliable one.",
    takeawayLabel: "The question to ask",
    takeaway: "How many of last month's messages turned into booked jobs? Do not claim a conversion figure.",
    icon: MessageSquareQuote,
    accentTone: "accent",
  },
  {
    id: "objection-03",
    number: "03",
    category: "Cost & Fit",
    quote: "It's too expensive for the calls we get.",
    answer:
      "Sometimes it is. If they take three after-hours calls a month, the maths doesn't work and you should say so. For restoration it usually does, because one dry-out covers a year of the fee. For a small HVAC shop with low volume, sell the website instead. Walking away from a bad fit protects the reputation.",
    takeawayLabel: "Honest qualification",
    takeaway: "Walking away from a bad fit protects the reputation.",
    icon: Scale,
    accentTone: "violet",
  },
  {
    id: "objection-04",
    number: "04",
    category: "Emergency Dispatch",
    quote: "It'll screw up the emergency calls. Our schedule changes every day.",
    warning:
      "This is the real one, and owners report exactly this: AI that books blind on emergency work caused more problems than it solved.",
    answer:
      "It shouldn't promise a time. It takes the details, tells the caller someone will call straight back, and texts the on-call tech. Their rules, their limits. If they can't define the rules, don't sell it yet.",
    takeawayLabel: "Non-negotiable rule",
    takeaway: "Their rules, their limits. If they can't define the rules, don't sell it yet.",
    icon: ShieldAlert,
    accentTone: "accent",
  },
  {
    id: "objection-05",
    number: "05",
    category: "Customer Relationships",
    quote: "My customers want a human. They call me because they know me.",
    answer:
      "Agree with them, and don't argue. The AI is for the calls nobody was going to answer, not the ones a person would. It never replaces the relationship, it catches the 2am burst pipe. Say that plainly and the objection usually dissolves.",
    takeawayLabel: "Clear positioning",
    takeaway: "It never replaces the relationship — it catches the 2am burst pipe.",
    icon: UserCheck,
    accentTone: "violet",
  },
];

const HONESTY_PILLARS = [
  {
    id: "pillar-testimony",
    index: "01",
    title: "Owner Testimony",
    description:
      "Every point on this page reflects what business owners actually report on the ground — not polished sales scripts or cherry-picked case studies.",
  },
  {
    id: "pillar-no-claims",
    index: "02",
    title: "No Invented Figures",
    description:
      "No unverified hang-up rates, conversion percentages, or lost-job estimates are claimed here because no trustworthy public benchmark exists.",
  },
  {
    id: "pillar-phone-records",
    index: "03",
    title: "Real Call Records",
    description:
      "When someone wants real numbers for their own business, the only honest source is pulling their actual missed-call and booking history.",
  },
];

const copyTextFallback = (text: string): boolean => {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
};

export const ObjectionHero = () => {
  const reduce = useReducedMotion() ?? false;

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EXPO_OUT, delay },
  });

  return (
    <section
      aria-label="Objection Handling Call Sheet Introduction"
      className="relative overflow-x-clip bg-deep/40 pb-[clamp(3.5rem,6vw,5.5rem)] pt-[clamp(7rem,12vh,9.5rem)] text-foreground"
    >
      {/* Atmospheric grid & radial glow matching AboutFounderKairos / AiAutomationSystems3D */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(167,139,250,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.055) 1px, transparent 1px)",
            backgroundSize: "clamp(3.25rem, 6vw, 5.25rem) clamp(3.25rem, 6vw, 5.25rem)",
            maskImage: "radial-gradient(ellipse 80% 75% at 50% 35%, black 18%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 35%, black 18%, transparent 80%)",
          }}
        />
        <div className="absolute right-[-12%] top-[-8%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2)_0%,rgba(109,40,217,0.08)_44%,transparent_72%)] blur-3xl" />
        <div className="absolute left-[-10%] bottom-[-18%] h-[28rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(155,130,243,0.09)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.75rem,3vw,2.75rem)]">
        <motion.div {...fadeUp(0)} className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 hover:text-accent"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="relative flex size-2 items-center justify-center">
              <div className="absolute size-2 animate-ping rounded-full bg-violet-400/55 motion-reduce:hidden" />
              <div className="relative size-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.95)]" />
            </div>
            <div className="h-px w-8 bg-gradient-to-r from-violet-400/80 to-transparent" />
            <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-violet-300/95">
              CALL SHEET · AI RECEPTIONIST
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-end gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <h1 className="flex flex-col text-[length:clamp(3.15rem,1.9rem+5.2vw,6.25rem)] leading-[0.88] tracking-[-0.02em] [overflow-wrap:anywhere]">
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-violet-500"
                delay={0.05}
                inViewMargin="0px"
                className="w-fit max-w-full"
                contentClassName="block pb-[0.06em]"
              >
                <div className="font-sans font-[800] uppercase text-foreground [font-stretch:78%]">
                  OBJECTION
                </div>
              </ColorBlockReveal>
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-accent"
                delay={0.18}
                inViewMargin="0px"
                className="w-fit max-w-full"
                contentClassName="block pb-[0.08em]"
              >
                <div className="bg-gradient-to-r from-violet-100 via-violet-300 to-accent bg-clip-text pr-[0.12em] font-serif font-normal italic uppercase tracking-[-0.01em] text-transparent [font-stretch:100%]">
                  HANDLING
                </div>
              </ColorBlockReveal>
            </h1>
          </div>

          <motion.div {...fadeUp(0.18)} className="flex flex-col gap-4 lg:pb-2">
            <div aria-hidden="true" className="h-px w-16 bg-gradient-to-r from-accent via-violet-400/70 to-transparent" />
            <p className="max-w-[44ch] text-[length:var(--text-body-lg)] font-light leading-[1.65] text-foreground/82">
              Five common objections business owners raise about AI receptionists — paired with honest, plain-spoken answers and the limits of what we can verify.
            </p>
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-muted-foreground">
              05 Objections · Owner Testimony · Zero Inflated Claims
            </p>
          </motion.div>
        </div>

        {/* Compact quick-jump strip for fast call-sheet access */}
        <motion.nav
          {...fadeUp(0.28)}
          aria-label="Jump to objection"
          className="flex flex-wrap items-center gap-2 pt-2"
        >
          {OBJECTION_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-foreground/80 transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-accent"
            >
              <span className="text-accent">{item.number}</span>
              <span>{item.category}</span>
            </a>
          ))}
          <a
            href="#data-limits"
            className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-violet-200 transition-all duration-300 hover:border-violet-300/60 hover:bg-violet-500/20"
          >
            <FileText aria-hidden="true" className="size-3.5" />
            <span>Data Limits</span>
          </a>
        </motion.nav>
      </div>
    </section>
  );
};

export const ObjectionListSection = () => {
  const reduce = useReducedMotion() ?? false;
  const [activeId, setActiveId] = useState<string>(OBJECTION_ITEMS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const elements = OBJECTION_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0.1 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopy = (item: ObjectionItem) => {
    const text = item.warning
      ? `"${item.quote}"

${item.warning}

Honest answer: ${item.answer}`
      : `"${item.quote}"

Honest answer: ${item.answer}`;

    const markCopied = () => {
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === item.id ? null : current));
      }, 1800);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(markCopied)
        .catch(() => {
          if (copyTextFallback(text)) markCopied();
        });
      return;
    }

    if (copyTextFallback(text)) markCopied();
  };

  return (
    <section
      aria-label="Five key objections and honest answers"
      className="relative overflow-x-clip bg-background/32 py-[var(--section-space)] text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-[-16%] top-[28%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute left-[-14%] top-[62%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(155,130,243,0.07)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)]">
        {/* Sticky left index rail */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-[clamp(5.5rem,10vh,7.25rem)] lg:self-start">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.22em] text-accent">
              THE FIVE OBJECTIONS
            </p>
            <h2 className="flex flex-col text-[length:clamp(2rem,1.45rem+2vw,3.1rem)] leading-[0.94] tracking-[-0.015em]">
              <span className="font-sans font-[800] uppercase text-foreground [font-stretch:78%]">
                Straight
              </span>
              <span className="font-serif font-normal italic uppercase text-foreground/78 [font-stretch:100%]">
                Answers Only
              </span>
            </h2>
            <p className="max-w-[30ch] text-[length:var(--text-small)] font-light leading-[1.6] text-muted-foreground">
              Read straight through or jump to the objection you&apos;re hearing on the call. Each card copies cleanly for notes.
            </p>
          </div>

          <nav aria-label="Objection sheet index" className="hidden flex-col border-t border-border lg:flex">
            {OBJECTION_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "group flex items-start gap-3.5 border-b border-border py-3.5 transition-colors duration-300",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "pt-0.5 font-mono text-[length:var(--text-label)] font-semibold tracking-[0.14em] transition-colors duration-300",
                      isActive ? "text-accent" : "text-muted-foreground group-hover:text-violet-300",
                    )}
                  >
                    {item.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-mono text-[0.6875rem] uppercase tracking-[0.14em]">
                      {item.category}
                    </p>
                    <p className="mt-0.5 line-clamp-1 font-serif text-[0.95rem] italic text-foreground/65">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className={cn(
                      "mt-1.5 size-1.5 shrink-0 rounded-full transition-all duration-300",
                      isActive
                        ? "bg-accent shadow-[0_0_10px_rgba(155,130,243,0.9)]"
                        : "bg-border group-hover:bg-violet-400/70",
                    )}
                  />
                </a>
              );
            })}
            <a
              href="#data-limits"
              className="group flex items-center gap-3.5 border-b border-border py-3.5 text-violet-300/85 transition-colors duration-300 hover:text-violet-200"
            >
              <FileText aria-hidden="true" className="size-3.5 shrink-0" />
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em]">
                What I Could Not Verify
              </p>
            </a>
          </nav>
        </aside>

        {/* Right column: Five editorial objection cards */}
        <div className="flex flex-col gap-[clamp(1.5rem,3vw,2.25rem)]">
          {OBJECTION_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isCopied = copiedId === item.id;
            const isViolet = item.accentTone === "violet";

            return (
              <motion.article
                key={item.id}
                id={item.id}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.75, ease: EXPO_OUT, delay: Math.min(idx * 0.05, 0.18) }}
                className={cn(
                  "scroll-mt-[clamp(6rem,11vh,8rem)] rounded-[var(--radius-card)] p-px shadow-[0_1.75rem_4rem_-1.75rem_rgba(0,0,0,0.9)]",
                  isViolet
                    ? "bg-gradient-to-br from-violet-300/35 via-white/8 to-purple-600/20"
                    : "bg-gradient-to-br from-accent/35 via-white/8 to-violet-400/18",
                )}
              >
                <div className="relative flex flex-col gap-[clamp(1.25rem,2.4vw,1.75rem)] overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-[#0b0a0d]/95 p-[clamp(1.35rem,3vw,2.35rem)]">
                  {/* Top hairline glow */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent to-transparent",
                      isViolet ? "via-violet-300/65" : "via-accent/65",
                    )}
                  />

                  {/* Card Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-image)] border shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
                          isViolet
                            ? "border-violet-300/30 bg-violet-500/15 text-violet-200"
                            : "border-accent/35 bg-accent/12 text-accent",
                        )}
                      >
                        <Icon aria-hidden="true" className="size-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          Objection {item.number} / 05
                        </p>
                        <p
                          className={cn(
                            "font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.16em]",
                            isViolet ? "text-violet-300" : "text-accent",
                          )}
                        >
                          {item.category}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      aria-label={isCopied ? `Copied objection ${item.number}` : `Copy objection ${item.number} and honest answer`}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] transition-all duration-300",
                        isCopied
                          ? "border-accent/60 bg-accent/15 text-accent"
                          : "border-border bg-black/45 text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                      )}
                    >
                      {isCopied ? (
                        <>
                          <Check aria-hidden="true" className="size-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="size-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* The Objection Pull-Quote */}
                  <h3 className="font-serif text-[length:clamp(1.65rem,1.25rem+1.5vw,2.45rem)] font-normal italic normal-case leading-[1.15] tracking-[-0.01em] text-foreground [font-stretch:100%]">
                    &ldquo;{item.quote}&rdquo;
                  </h3>

                  {/* Optional Owner Field Warning (Objection 4) */}
                  {item.warning && (
                    <div className="flex items-start gap-3 rounded-[var(--radius-image)] border border-accent/30 bg-accent/[0.08] px-4 py-3.5">
                      <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                      <p className="text-[length:var(--text-small)] font-normal leading-[1.6] text-foreground/90">
                        {item.warning}
                      </p>
                    </div>
                  )}

                  {/* Honest Answer Block */}
                  <div
                    className={cn(
                      "rounded-r-[var(--radius-image)] border-l-2 bg-gradient-to-r to-transparent py-[clamp(0.95rem,1.8vw,1.3rem)] pl-[clamp(1rem,2vw,1.5rem)] pr-[clamp(0.9rem,1.8vw,1.25rem)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
                      isViolet
                        ? "border-violet-400/85 from-violet-500/[0.11] via-purple-600/[0.04]"
                        : "border-accent/85 from-accent/[0.10] via-accent/[0.03]",
                    )}
                  >
                    <p
                      className={cn(
                        "mb-2 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.22em]",
                        isViolet ? "text-violet-300" : "text-accent",
                      )}
                    >
                      Honest Answer
                    </p>
                    <p className="text-[length:var(--text-body)] font-light leading-[1.72] text-foreground/86">
                      {item.answer}
                    </p>
                  </div>

                  {/* Bottom Line Takeaway */}
                  <div className="flex flex-col gap-1 border-t border-border/70 pt-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <p className="shrink-0 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {item.takeawayLabel}
                    </p>
                    <p className="text-[length:var(--text-small)] font-medium text-foreground/90 sm:text-right">
                      {item.takeaway}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const ObjectionDataLimits = () => {
  const reduce = useReducedMotion() ?? false;

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 as const },
    transition: { duration: 0.8, ease: EXPO_OUT, delay },
  });

  return (
    <section
      aria-label="What I could not verify — limits of the data"
      className="relative overflow-x-clip bg-deep/55 py-[var(--section-space)] text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(139,92,246,0.14)_0%,rgba(155,130,243,0.06)_45%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,4.5vw,3.75rem)]">
        <div className="rounded-[var(--radius-card)] bg-gradient-to-br from-accent/35 via-white/10 to-violet-400/30 p-px shadow-[0_2rem_5rem_-1.5rem_rgba(0,0,0,0.95)]">
          <div className="relative overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-[#09080c]/95 p-[clamp(1.75rem,4vw,3.25rem)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
            />
            <div className="grid grid-cols-1 items-start gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="flex flex-col gap-4">
                <motion.div {...fadeUp(0)} className="flex items-center gap-3">
                  <div className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(155,130,243,0.95)]" />
                  <div className="h-px w-8 bg-gradient-to-r from-accent/80 to-transparent" />
                  <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.22em] text-accent">
                    Limits of the Data
                  </p>
                </motion.div>

                <JetexTitle
                  heavy="What I Could"
                  serif="Not Verify"
                  className="text-[length:clamp(2.4rem,1.6rem+3.1vw,4.25rem)]"
                />
              </div>

              <motion.div
                {...fadeUp(0.14)}
                className="flex flex-col gap-5 rounded-r-[var(--radius-card)] border-l-2 border-accent/85 bg-gradient-to-r from-accent/[0.09] via-violet-500/[0.04] to-transparent py-[clamp(1.1rem,2vw,1.6rem)] pl-[clamp(1.2rem,2.4vw,1.85rem)] pr-[clamp(1rem,2vw,1.5rem)]"
              >
                <p className="text-[length:var(--text-body-lg)] font-light leading-[1.68] text-foreground/92">
                  There is no trustworthy public number for how often callers hang up on an AI receptionist, or how many missed calls become lost jobs.
                </p>
                <p className="text-[length:var(--text-body)] font-light leading-[1.7] text-foreground/78">
                  Everything above is owner testimony, not measurement. If you want real numbers, the only honest source is their own phone records.
                </p>
              </motion.div>
            </div>

            <div className="mt-[clamp(2rem,3.5vw,3rem)] grid grid-cols-1 gap-4 border-t border-border/80 pt-[clamp(1.5rem,3vw,2.25rem)] md:grid-cols-3">
              {HONESTY_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.id}
                  {...fadeUp(0.08 + idx * 0.08)}
                  className="flex flex-col gap-2.5 rounded-[var(--radius-image)] border border-border/80 bg-black/45 p-5"
                >
                  <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-violet-300">
                    {pillar.index} · Standard
                  </p>
                  <h3 className="font-sans text-[length:clamp(1.05rem,0.95rem+0.4vw,1.25rem)] font-[800] uppercase leading-[1.15] tracking-[-0.01em] text-foreground [font-stretch:82%]">
                    {pillar.title}
                  </h3>
                  <p className="text-[length:var(--text-small)] font-light leading-[1.6] text-muted-foreground">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ObjectionCtaBand = () => {
  const reduce = useReducedMotion() ?? false;

  return (
    <section
      aria-label="Next steps"
      className="relative bg-secondary/78 pb-[var(--section-space)] pt-[calc(var(--section-space)+var(--bow))] text-secondary-foreground backdrop-blur-[2px] [--bow:clamp(2rem,5vw,4.5rem)]"
      style={{
        maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0 0Q50 200 100 0V100H0Z'/%3E%3C/svg%3E"), linear-gradient(#000, #000)`,
        maskSize: "100% var(--bow), 100% calc(100% - var(--bow) + 1px)",
        maskPosition: "top, bottom",
        maskRepeat: "no-repeat",
      }}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: EXPO_OUT }}
        className="mx-auto flex w-[var(--container)] flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"
      >
        <div className="flex max-w-[40rem] flex-col gap-4">
          <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.22em] text-accent">
            LIVE TEST OVER PITCH
          </p>
          <h2 className="flex flex-col text-[length:clamp(2.4rem,1.6rem+3.2vw,4.5rem)] leading-[0.9] tracking-[-0.02em]">
            <span className="font-sans font-[800] uppercase text-foreground [font-stretch:78%]">
              Test It On
            </span>
            <span className="font-serif font-normal italic uppercase text-foreground/78 [font-stretch:100%]">
              Your Own Line.
            </span>
          </h2>
          <p className="max-w-[46ch] text-[length:var(--text-body)] font-light leading-[1.65] text-foreground/72">
            No descriptions and no inflated claims. Reach out to discuss your call volume, define your rules, or see the AI automation systems in action.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
          <Link
            to="/#book-demo"
            className="btn-primary inline-flex items-center gap-2 whitespace-nowrap"
          >
            <span>Book Your Free Demo</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link
            to="/#demo"
            className="btn-link inline-flex items-center gap-1.5 whitespace-nowrap text-foreground/85 hover:text-accent"
          >
            <span>Try Interactive Demo</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};
