import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";

const SiteBackground = () => {
  const reduce = useReducedMotion() ?? false;
  const grainId = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 isolate select-none overflow-hidden bg-deep"
    >
      {/* Layered obsidian, violet, metallic silver, and subtle champagne-gold atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 72% 58% at 78% 12%, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 68%)",
            "radial-gradient(ellipse 65% 52% at 14% 38%, rgba(218, 192, 134, 0.085) 0%, transparent 64%)",
            "radial-gradient(ellipse 68% 58% at 84% 72%, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 68%)",
            "radial-gradient(ellipse 58% 48% at 22% 92%, color-mix(in srgb, var(--primary) 8%, transparent) 0%, transparent 65%)",
            "linear-gradient(168deg, var(--deep) 0%, var(--background) 42%, color-mix(in srgb, var(--accent) 4%, var(--deep)) 76%, var(--deep) 100%)",
          ].join(", "),
        }}
      />

      {/* Slow drifting ambient light orbs for organic depth */}
      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: ["0%", "6%", "-4%", "0%"],
                y: ["0%", "-5%", "4%", "0%"],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={
          reduce
            ? undefined
            : { duration: 28, ease: "easeInOut", repeat: Infinity }
        }
        className="absolute -right-[10%] -top-[14%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent)_0%,transparent_68%)] blur-3xl will-change-transform"
      />
      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: ["0%", "-5%", "5%", "0%"],
                y: ["0%", "6%", "-3%", "0%"],
                scale: [1, 0.95, 1.06, 1],
              }
        }
        transition={
          reduce
            ? undefined
            : { duration: 34, ease: "easeInOut", repeat: Infinity }
        }
        className="absolute -left-[14%] top-[34%] h-[40rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(218,192,134,0.1)_0%,color-mix(in_srgb,var(--accent)_8%,transparent)_46%,transparent_72%)] blur-3xl will-change-transform"
      />
      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: ["0%", "4%", "-5%", "0%"],
                y: ["0%", "-4%", "5%", "0%"],
              }
        }
        transition={
          reduce
            ? undefined
            : { duration: 30, ease: "easeInOut", repeat: Infinity }
        }
        className="absolute -bottom-[16%] right-[12%] h-[38rem] w-[52rem] rounded-full bg-[radial-gradient(ellipse,color-mix(in_srgb,var(--primary)_9%,transparent)_0%,color-mix(in_srgb,var(--accent)_11%,transparent)_42%,transparent_72%)] blur-3xl will-change-transform"
      />

      {/* Fine precision coordinate dot lattice */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--primary) 26%, transparent) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse 88% 82% at 50% 48%, black 18%, transparent 88%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 82% at 50% 48%, black 18%, transparent 88%)",
        }}
      />

      {/* Flowing curved light beams across the full viewport (Canvas 2D, no WebGL conflict) */}
      <BeamsBackground
        lines={38}
        beams={28}
        lineAlpha={0.16}
        beamWidth={2.1}
        className="absolute inset-0 z-0 size-full text-accent opacity-[0.48] [mask-image:radial-gradient(ellipse_92%_86%_at_52%_50%,black_28%,transparent_94%)]"
      />

      {/* Secondary metallic silver light threads sweeping across */}
      <BeamsBackground
        lines={18}
        beams={10}
        lineAlpha={0.08}
        beamWidth={1.6}
        className="absolute inset-0 z-0 size-full text-primary opacity-[0.3] [transform:scaleX(-1)] [mask-image:radial-gradient(ellipse_80%_74%_at_48%_50%,black_20%,transparent_88%)]"
      />

      {/* Subtle architectural film grain to eliminate dark gradient banding */}
      <svg className="absolute inset-0 size-full opacity-[0.042] mix-blend-overlay">
        <filter id={grainId} colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={3}
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="1.25 1.25 1.25 0 -1.35 1.25 1.25 1.25 0 -1.35 1.25 1.25 1.25 0 -1.35 0 0 0 0 1"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainId})`} />
      </svg>

      {/* Soft edge vignette framing the viewport */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_45%,rgba(2,2,4,0.68)_100%)]" />
    </div>
  );
};

export default SiteBackground;
