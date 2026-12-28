import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type AboutFounderKairosProps = {
  eyebrow?: string;
  headlinePrimary?: string;
  headlineAccent?: string;
  lead?: string;
  paragraphs?: string[];
  principlePrefix?: string;
  principleHighlight?: string;
  closingParagraph?: string;
  closingStatement?: string;
  signature?: string;
  featurePanelLines?: [string, string];
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const AboutFounderKairos = ({
  eyebrow = "FOUNDER & CEO",
  headlinePrimary = "ABOUT THE",
  headlineAccent = "FOUNDER",
  lead = "I'm the founder of KAIROS Systems LLC, driven by a vision to bring artificial intelligence, automation, and innovative technology together to transform the way people work, build, and grow.",
  paragraphs = [
    "I believe technology should do more than make life easier. It should eliminate unnecessary work, create opportunities, and give people the freedom to focus on what matters most.",
    "My approach combines entrepreneurial thinking, forward-thinking technology, and a passion for building intelligent systems that deliver real value.",
  ],
  principlePrefix = "KAIROS was created around one principle:",
  principleHighlight = "Your time is your greatest asset. Use it wisely.",
  closingParagraph = "I'm building more than a business. I'm building an ecosystem of intelligent AI tools, automated workflows, and innovative solutions designed to empower entrepreneurs, businesses, and the next generation of digital creators.",
  closingStatement = "The future isn't something we wait for. It's something we build.",
  signature = "Founder & CEO — KAIROS Systems LLC",
  featurePanelLines = ["BUILDING TOMORROW.", "AUTOMATING TODAY."],
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NufkPhRPp6NXGn3iH3dS9xiq3q/uploaded-1798452300764-scjjlzdc.png",
  imageAlt = "Founder and CEO of KAIROS Systems LLC in a black turtleneck and blazer",
  ariaLabel = "About the Founder",
  className,
}: AboutFounderKairosProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  usePreloadImages(sectionRef);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "2.5%"]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.035]);
  const glowY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["6%", "-6%"]);

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 as const },
    transition: { duration: 0.85, ease: EXPO_OUT, delay },
  });

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className={cn(
        "relative overflow-x-clip bg-black py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      {/* Atmospheric deep-black & electric-violet lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(167,139,250,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.05) 1px, transparent 1px)",
            backgroundSize: "clamp(3.25rem, 6vw, 5.5rem) clamp(3.25rem, 6vw, 5.5rem)",
            maskImage: "radial-gradient(ellipse 80% 72% at 62% 48%, black 18%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 72% at 62% 48%, black 18%, transparent 78%)",
          }}
        />
        <motion.div
          style={{ y: glowY }}
          className="absolute right-[-12%] top-[6%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,rgba(109,40,217,0.11)_40%,transparent_72%)] blur-3xl will-change-transform"
        />
        <div className="absolute left-[-14%] top-[-8%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.12)_0%,rgba(88,28,135,0.05)_48%,transparent_72%)] blur-3xl" />
        <div className="absolute bottom-[-16%] left-[24%] h-[28rem] w-[38rem] rounded-full bg-[radial-gradient(ellipse,rgba(124,58,237,0.11)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      </div>

      <div className="relative mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 items-start gap-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)] lg:gap-[clamp(3.25rem,5.5vw,5.5rem)]">
          {/* Left column — Narrative */}
          <div className="flex min-w-0 flex-col">
            {eyebrow && (
              <motion.div
                {...fadeUp(0)}
                className="mb-[clamp(1.25rem,2vw,1.75rem)] flex items-center gap-3"
              >
                <div className="relative flex size-2 items-center justify-center">
                  <div className="absolute size-2 animate-ping rounded-full bg-violet-400/50 motion-reduce:hidden" />
                  <div className="relative size-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.95)]" />
                </div>
                <div className="h-px w-8 bg-gradient-to-r from-violet-400/75 to-transparent" />
                <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-violet-300/90">
                  {eyebrow}
                </p>
              </motion.div>
            )}

            <h2 className="flex flex-col text-[length:clamp(2.85rem,1.75rem+4.1vw,5.25rem)] leading-[0.9] tracking-[-0.02em] [overflow-wrap:anywhere]">
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-violet-500"
                delay={0.08}
                className="w-fit max-w-full"
                contentClassName="block pb-[0.06em]"
              >
                <div className="font-sans font-[800] uppercase [font-stretch:78%] text-foreground">
                  {headlinePrimary}
                </div>
              </ColorBlockReveal>
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-violet-400"
                delay={0.2}
                className="w-fit max-w-full"
                contentClassName="block pb-[0.08em]"
              >
                <div className="bg-gradient-to-r from-violet-100 via-violet-300 to-purple-400 bg-clip-text pr-[0.12em] font-serif font-normal italic uppercase tracking-[-0.01em] text-transparent [font-stretch:100%]">
                  {headlineAccent}
                </div>
              </ColorBlockReveal>
            </h2>

            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.25 }}
              className="my-[clamp(1.75rem,3vw,2.5rem)] h-px w-24 origin-left bg-gradient-to-r from-violet-400 via-purple-500/60 to-transparent"
            />

            <div className="flex max-w-[54ch] flex-col gap-[clamp(1.15rem,2vw,1.5rem)]">
              <motion.p
                {...fadeUp(0.12)}
                className="text-[length:var(--text-body-lg)] font-normal leading-[1.68] text-foreground/92"
              >
                {lead}
              </motion.p>

              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={paragraph}
                  {...fadeUp(0.18 + index * 0.06)}
                  className="text-[length:var(--text-body)] font-light leading-[1.72] text-foreground/72"
                >
                  {paragraph}
                </motion.p>
              ))}

              <motion.div
                {...fadeUp(0.32)}
                className="my-[clamp(0.35rem,1vw,0.65rem)] rounded-r-[var(--radius-card)] border-l-2 border-violet-400/85 bg-gradient-to-r from-violet-500/[0.11] via-purple-600/[0.04] to-transparent py-[clamp(0.9rem,1.6vw,1.25rem)] pl-[clamp(1.1rem,2vw,1.5rem)] pr-[clamp(1rem,2vw,1.5rem)] shadow-[inset_0_1px_0_rgba(167,139,250,0.12)]"
              >
                <p className="text-[length:var(--text-body)] font-light leading-[1.65] text-foreground/78">
                  {principlePrefix}{" "}
                  <strong className="font-semibold text-white">
                    {principleHighlight}
                  </strong>
                </p>
              </motion.div>

              <motion.p
                {...fadeUp(0.38)}
                className="text-[length:var(--text-body)] font-light leading-[1.72] text-foreground/72"
              >
                {closingParagraph}
              </motion.p>

              <motion.p
                {...fadeUp(0.44)}
                className="pt-[clamp(0.5rem,1.2vw,0.85rem)] font-serif text-[length:clamp(1.5rem,1.2rem+1vw,2.1rem)] font-normal italic leading-[1.2] tracking-[-0.01em] text-white"
              >
                {closingStatement}
              </motion.p>

              <motion.div
                {...fadeUp(0.5)}
                className="mt-[clamp(0.25rem,1vw,0.75rem)] flex items-center gap-3.5"
              >
                <div
                  aria-hidden="true"
                  className="h-px w-8 bg-gradient-to-r from-violet-400/85 to-purple-500/35"
                />
                <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.18em] text-violet-200/80">
                  {signature}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right column — Founder Portrait & Glass Feature Panel */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1, ease: EXPO_OUT, delay: 0.16 }}
            className="relative mx-auto w-full max-w-[30rem] lg:sticky lg:top-[clamp(5.5rem,10vh,7.25rem)] lg:mx-0 lg:ml-auto lg:max-w-[32rem]"
          >
            {/* Outer subtle violet aura behind the portrait frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_55%_42%,rgba(139,92,246,0.28)_0%,rgba(124,58,237,0.12)_48%,transparent_74%)] blur-2xl"
            />

            {/* Precision metallic violet hairline frame */}
            <div className="relative rounded-[var(--radius-card)] bg-gradient-to-br from-violet-300/45 via-white/10 to-purple-600/35 p-px shadow-[0_2rem_5rem_-1.5rem_rgba(0,0,0,0.95),0_0_4rem_-1.25rem_rgba(139,92,246,0.3)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-black">
                {/* Scroll-linked portrait drift */}
                <motion.div
                  style={{ y: portraitY, scale: portraitScale }}
                  className="absolute inset-x-0 bottom-[-2%] top-0 origin-[50%_28%] will-change-transform"
                >
                  {/* Native 1402x1122 coordinate frame anchored right so the founder sits dead-center */}
                  <div className="absolute bottom-0 right-[-2%] top-0 aspect-[1402/1122] h-full">
                    <Media
                      src={imageSrc}
                      alt={imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="block size-full object-cover"
                    />
                    {/* Clean pure-black mask solely over the baked-in left text band (x<=48.15%, y=44.4%..51.4%) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[44%] left-0 top-[41%] w-[51.5%] bg-[linear-gradient(to_right,#000000_0%,#000000_95%,transparent_100%)]"
                    />
                  </div>
                </motion.div>

                {/* Subtle studio-style electric violet rim lighting */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_48%_at_86%_22%,rgba(167,139,250,0.22),transparent_68%),radial-gradient(ellipse_48%_42%_at_12%_34%,rgba(124,58,237,0.18),transparent_68%)] mix-blend-screen"
                />
                {/* Soft edge vignette into deep black */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_48%,rgba(0,0,0,0.58)_100%)]"
                />
                {/* Bottom scrim for crystal-clear glass panel contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black/95 via-black/45 to-transparent"
                />

                {/* Precision corner accents */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-4 size-5 border-l border-t border-violet-300/45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 size-5 border-r border-t border-violet-300/45"
                />

                {/* Glass-style feature panel */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.36 }}
                  className="absolute inset-x-[clamp(0.85rem,2vw,1.25rem)] bottom-[clamp(0.85rem,2vw,1.25rem)] overflow-hidden rounded-[var(--radius-image)] border border-violet-300/25 bg-black/45 px-[clamp(1rem,2vw,1.35rem)] py-[clamp(0.9rem,1.7vw,1.15rem)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1.25rem_2.75rem_-0.75rem_rgba(0,0,0,0.85),0_0_28px_-8px_rgba(139,92,246,0.4)] backdrop-blur-xl"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/75 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-400/[0.10] via-transparent to-purple-500/[0.08]"
                  />
                  <div className="relative flex items-center justify-between gap-4">
                    <div className="flex flex-col gap-0.5">
                      <p className="font-mono text-[length:clamp(0.6875rem,0.62rem+0.25vw,0.8125rem)] font-semibold uppercase leading-[1.35] tracking-[0.2em] text-white">
                        {featurePanelLines[0]}
                      </p>
                      <p className="font-mono text-[length:clamp(0.6875rem,0.62rem+0.25vw,0.8125rem)] font-semibold uppercase leading-[1.35] tracking-[0.2em] text-violet-300">
                        {featurePanelLines[1]}
                      </p>
                    </div>
                    <div
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-violet-300/30 bg-violet-500/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                    >
                      <div className="size-1.5 rounded-full bg-violet-300 shadow-[0_0_10px_rgba(196,181,253,0.95)]" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutFounderKairos;
