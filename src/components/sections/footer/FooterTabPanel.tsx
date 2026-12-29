import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Copy, Globe, Mail } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { label: string; href?: string; handle?: string };

type FooterTabPanelProps = {
  titleHeavy?: string;
  brand?: string;
  logoSrc?: string;
  titleSerif?: string;
  imageSrc?: string;
  imageAlt?: string;
  pagesTitle?: string;
  pages?: Link[];
  socialsTitle?: string;
  socials?: Link[];
  buttonText?: string;
  buttonHref?: string;
  legal?: Link[];
  signaturePath?: string;
  ariaLabel?: string;
  className?: string;
};

const SIGNATURE =
  "M8 86 C 30 40 52 8 46 30 S 30 96 44 88 S 78 20 92 14 S 70 92 84 86 S 120 40 132 44 S 118 84 132 80 S 168 36 178 40 S 162 82 178 78 S 214 38 226 44 S 212 82 228 76 S 270 46 292 52";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.21 8.21 0 0 0 4.76 1.52V6.78a4.86 4.86 0 0 1-1-.09Z" />
  </svg>
);

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const renderSocialIcon = (label: string, href: string) => {
  const lower = label.toLowerCase();
  if (lower === "instagram" || /instagram\.com/i.test(href)) {
    return <InstagramIcon className="size-5" />;
  }
  if (lower === "tiktok" || /tiktok\.com/i.test(href)) {
    return <TikTokIcon className="size-5" />;
  }
  if (lower === "discord" || /discord\.(com|gg)/i.test(href)) {
    return <DiscordIcon className="size-5" />;
  }
  if (lower === "email" || /^mailto:/i.test(href)) {
    return <Mail className="size-5" strokeWidth={1.75} />;
  }
  if (lower === "website" || /^https?:\/\//i.test(href)) {
    return <Globe className="size-5" strokeWidth={1.75} />;
  }
  return null;
};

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

const FooterTabPanel = ({
  titleHeavy = "A legacy",
  brand,
  logoSrc,
  titleSerif = "in motion.",
  imageSrc = "https://img.b2bpic.net/free-photo/overhead-view-keyboard-with-office-stationery-leaves-white-background_23-2148041903.jpg",
  imageAlt = "An overhead view of keyboard with office stationery and leaves on white background",
  pagesTitle = "Pages",
  pages = [{ label: "Home", href: "#" }, { label: "The journey", href: "#" }, { label: "Press", href: "#" }, { label: "Enquiries", href: "#" }],
  socialsTitle = "Direct Contact",
  socials = [
    { label: "Email", handle: "kairossystems.inquiries@gmail.com", href: "mailto:kairossystems.inquiries@gmail.com" },
  ],
  buttonText = "Book Your Free Demo",
  buttonHref = "/#book-demo",
  legal = [{ label: "Privacy policy", href: "#" }, { label: "Terms", href: "#" }],
  signaturePath = SIGNATURE,
  ariaLabel,
  className,
}: FooterTabPanelProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [copiedAnnouncement, setCopiedAnnouncement] = useState("");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyHandle = (label: string, handle: string) => {
    const showCopied = () => {
      setCopiedLabel(label);
      setCopiedAnnouncement(`${label} handle ${handle} copied to clipboard`);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedLabel(null);
        setCopiedAnnouncement("");
        copyTimerRef.current = null;
      }, 2000);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(handle)
        .then(showCopied)
        .catch(() => {
          if (copyTextFallback(handle)) {
            showCopied();
          }
        });
      return;
    }

    if (copyTextFallback(handle)) {
      showCopied();
    }
  };

  const linkList = (title: string, links: Link[], align: string) =>
    links.length > 0 && (
      <nav aria-label={title} className={cn("relative z-20 flex flex-col items-center gap-3 text-center", align)}>
        {title && <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">{title}</p>}
        <ul className="flex flex-col items-center gap-1">
          {links.map((link) => {
            const href = link.href ?? "#";
            const external = /^https?:\/\//.test(href);
            const internal = href.startsWith("/");
            const linkClass = "inline-flex flex-col items-center gap-1 transition-opacity duration-[var(--dur-fast)] hover:opacity-60";
            const label = (
              <p className="text-[length:var(--text-h3)] font-[number:var(--heading-weight)] uppercase leading-[1.05] [font-stretch:78%]">
                {link.label}
              </p>
            );
            return (
              <li key={link.href && link.href !== "#" ? link.href : link.label}>
                {internal ? (
                  <Link to={href} className={linkClass}>
                    {label}
                  </Link>
                ) : (
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className={linkClass}
                  >
                    {label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    );

  const sharedHandle =
    socials.length > 0 && socials.every((s) => s.handle && s.handle === socials[0].handle)
      ? socials[0].handle
      : undefined;

  const socialList = (title: string, links: Link[], align: string) =>
    links.length > 0 && (
      <nav aria-label={title} className={cn("relative z-20 flex flex-col items-center gap-4 text-center", align)}>
        {title && <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">{title}</p>}
        <ul className="flex flex-wrap items-start justify-center gap-x-6 gap-y-5">
          {links.map((link) => {
            const href = link.href ?? "";
            const hasHref = Boolean(href) && href !== "#";
            const external = /^https?:\/\//.test(href);
            const icon = renderSocialIcon(link.label, href);
            const isCopied = copiedLabel === link.label;
            const handle = link.handle;
            const isInteractive = hasHref || Boolean(handle);
            const ariaLabelText = hasHref
              ? handle
                ? `${link.label} (${handle})`
                : link.label
              : handle
                ? isCopied
                  ? `${handle} copied to clipboard`
                  : `Copy ${link.label} handle ${handle}`
                : link.label;

            const iconBox = icon && (
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-[var(--radius-button)] border transition-colors duration-[var(--dur-fast)]",
                  isInteractive
                    ? isCopied
                      ? "border-accent bg-card/60 text-accent"
                      : "border-foreground/25 bg-card/60 text-foreground group-hover:border-accent group-hover:text-accent group-focus-visible:border-accent group-focus-visible:text-accent"
                    : "border-transparent bg-transparent text-foreground/75"
                )}
              >
                {isCopied ? <Check aria-hidden="true" className="size-5" strokeWidth={2.2} /> : icon}
              </div>
            );

            const inner = (
              <>
                {iconBox}
                <div className="inline-flex items-center gap-0.5">
                  <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-none tracking-[var(--label-tracking)]">
                    {isCopied ? "Copied" : link.label}
                  </p>
                  {external && (
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 shrink-0 opacity-70 transition-transform duration-[var(--dur-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  )}
                  {!hasHref && handle && (
                    isCopied ? (
                      <Check
                        aria-hidden="true"
                        className="size-3 shrink-0 text-accent"
                        strokeWidth={2}
                      />
                    ) : (
                      <Copy
                        aria-hidden="true"
                        className="size-3 shrink-0 opacity-70 transition-opacity duration-[var(--dur-fast)] group-hover:opacity-100"
                        strokeWidth={1.75}
                      />
                    )
                  )}
                </div>
                {!sharedHandle && handle && (
                  <p className="font-mono text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-muted-foreground transition-colors duration-[var(--dur-fast)] group-hover:text-foreground">
                    {handle}
                  </p>
                )}
              </>
            );

            return (
              <li key={link.label} className={!hasHref && handle ? "min-w-[4.75rem]" : undefined}>
                {hasHref ? (
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={ariaLabelText}
                    className="group inline-flex flex-col items-center gap-2 text-foreground transition-colors duration-[var(--dur-fast)] hover:text-accent focus-visible:text-accent"
                  >
                    {inner}
                  </a>
                ) : handle ? (
                  <button
                    type="button"
                    onClick={() => handleCopyHandle(link.label, handle)}
                    aria-label={ariaLabelText}
                    title={isCopied ? "Copied!" : `Click to copy ${handle}`}
                    className={cn(
                      "group inline-flex cursor-pointer flex-col items-center gap-2 transition-colors duration-[var(--dur-fast)] hover:text-accent focus-visible:text-accent",
                      isCopied ? "text-accent" : "text-foreground"
                    )}
                  >
                    {inner}
                  </button>
                ) : (
                  <div
                    aria-label={ariaLabelText}
                    className="inline-flex flex-col items-center gap-2 text-foreground/75"
                  >
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {sharedHandle && (
          <p className="font-mono text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-muted-foreground">
            {sharedHandle}
          </p>
        )}
        <span aria-live="polite" className="sr-only">
          {copiedAnnouncement}
        </span>
      </nav>
    );

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={cn("relative bg-transparent px-[0.8125rem] pb-[0.8125rem] pt-[clamp(1rem,3vw,2.5rem)] text-secondary-foreground", className)}>
      <div className="liquid-glass-strong relative isolate overflow-hidden rounded-[var(--radius-card)] text-foreground">
        <div aria-hidden="true" className="kit-pattern !absolute">
          <ContourLinesBackground className="text-foreground/10" />
        </div>
        <div className="relative overflow-hidden pb-[clamp(5rem,9vw,7rem)] text-foreground">
          <div className="relative mx-auto flex w-[var(--container)] flex-col items-center pt-[clamp(3.5rem,8vw,6.5rem)]">
            <div className="flex flex-col items-center">
              {logoSrc ? (
                <img src={logoSrc} alt={brand ?? ""} loading="lazy" decoding="async" className="mb-[clamp(1.25rem,2.5vw,2rem)] block h-[2.5rem] w-auto max-w-[14rem] object-contain" />
              ) : (
                brand && <p className="mb-[clamp(1.25rem,2.5vw,2rem)] text-[length:var(--text-label)] font-medium uppercase leading-[1.2] tracking-[var(--label-tracking)] text-foreground/70">{brand}</p>
              )}
              <JetexTitle heavy={titleHeavy} serif={titleSerif} align="center" className="text-[length:var(--text-display)]" />
              <svg aria-hidden viewBox="0 0 300 100" className="pointer-events-none mt-[clamp(0.5rem,1.5vw,1rem)] w-[clamp(8rem,16vw,13rem)] text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <motion.path
                  d={signaturePath}
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.8, ease: kit.ease, delay: 0.3 }}
                />
              </svg>
            </div>

            <div className="relative mt-[clamp(1.5rem,4vw,2.5rem)] grid w-full grid-cols-2 items-end gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] lg:grid-cols-[1fr_minmax(0,26rem)_1fr]">
              {linkList(pagesTitle, pages, "lg:mb-[clamp(6rem,12vw,10rem)]")}
              {imageSrc && (
                <ColorBlockReveal
                  src={imageSrc}
                  alt={imageAlt}
                  direction="right"
                  colorClassName="bg-current"
                  contentClassName="object-top"
                  className="z-10 col-span-2 row-start-2 mx-auto aspect-[4/5] w-[min(100%,18rem)] [mask-image:radial-gradient(75%_85%_at_50%_45%,black_55%,transparent_100%)] lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:w-full"
                />
              )}
              {socialList(socialsTitle, socials, "lg:col-start-3 lg:row-start-1 lg:mb-[clamp(6rem,12vw,10rem)]")}
            </div>
          </div>

          {buttonText && (
            <div className="absolute inset-x-0 bottom-[clamp(1rem,2.6vw,2rem)] z-20 flex justify-center">
              {buttonHref.startsWith("/") ? (
                <Link to={buttonHref} className="btn-primary">
                  <p className="btn-label">{buttonText}</p>
                  <svg aria-hidden viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 9 L9 3 M4 3 H9 V8" />
                  </svg>
                </Link>
              ) : (
                <a href={buttonHref} className="btn-primary">
                  <p className="btn-label">{buttonText}</p>
                  <svg aria-hidden viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 9 L9 3 M4 3 H9 V8" />
                  </svg>
                </a>
              )}
            </div>
          )}
        </div>
        {legal.length > 0 && (
          <div className="relative flex justify-center px-[clamp(1rem,2.5vw,2rem)] pb-[clamp(1rem,2.5vw,1.75rem)] lg:justify-end">
            <ul className="flex gap-5">
            {legal.map((link, index) => (
              <li key={index}>
                <a href={link.href ?? "#"} className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] hover:opacity-60">
                  {link.label}
                </a>
              </li>
            ))}
            </ul>
          </div>
        )}
      </div>
    </footer>
  );
};

export default FooterTabPanel;
