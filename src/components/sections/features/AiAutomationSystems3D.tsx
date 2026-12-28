import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Cpu,
  Headphones,
  Mail,
  MessageSquare,
  MoonStar,
  Network,
  PackageCheck,
  PhoneCall,
  PhoneForwarded,
  Sparkles,
  UserPlus,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import AiNeuralCore3D from "./AiNeuralCore3D";
import TiltCard3D from "./TiltCard3D";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type Capability = {
  id: string;
  text: string;
  icon: LucideIcon;
};

type SolutionPillar = {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
};

type ConsoleTabId = "voice" | "email" | "schedule" | "orders" | "network";

type ConsoleTab = {
  id: ConsoleTabId;
  label: string;
  icon: LucideIcon;
  nodeIndex: number;
  status: string;
};

const CONSOLE_TABS: ConsoleTab[] = [
  { id: "voice", label: "Voice Agent", icon: PhoneCall, nodeIndex: 0, status: "Call Handling Active" },
  { id: "email", label: "Email Ops", icon: Mail, nodeIndex: 1, status: "Inbox Triage Active" },
  { id: "schedule", label: "Scheduling", icon: CalendarClock, nodeIndex: 2, status: "Calendar Synced" },
  { id: "orders", label: "Order Desk", icon: PackageCheck, nodeIndex: 3, status: "Intake Queue Ready" },
  { id: "network", label: "Agent Network", icon: Network, nodeIndex: -1, status: "Mesh Orchestrated" },
];

const RUNNER_CAPABILITIES: Capability[] = [
  { id: "cap-phone", text: "Answering incoming business phone calls.", icon: PhoneCall },
  { id: "cap-email", text: "Responding to customer emails.", icon: Mail },
  { id: "cap-booking", text: "Booking appointments and managing schedules.", icon: CalendarClock },
  { id: "cap-orders", text: "Taking customer orders and processing order requests.", icon: PackageCheck },
  { id: "cap-faq", text: "Handling customer inquiries and frequently asked questions.", icon: MessageSquare },
  { id: "cap-reminders", text: "Managing appointment confirmations and reminders.", icon: CalendarCheck },
  { id: "cap-leads", text: "Capturing leads and following up with potential customers.", icon: UserPlus },
  { id: "cap-routing", text: "Routing important calls and escalating complex situations to human staff.", icon: PhoneForwarded },
  { id: "cap-afterhours", text: "Operating outside normal business hours without requiring a human receptionist.", icon: MoonStar },
];

const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: "pillar-agents",
    code: "01",
    title: "Custom AI Agents",
    description:
      "Develop specialized AI agents tailored to individual business needs, departments, and operational workflows.",
    highlights: ["Department-Specific Logic", "Tool & CRM Actions", "Safe Human Escalation"],
    icon: Bot,
  },
  {
    id: "pillar-automation",
    code: "02",
    title: "Business Process Automation",
    description:
      "Connect business systems, automate repetitive tasks, streamline administrative operations, and improve productivity.",
    highlights: ["Cross-System Workflows", "Zero-Touch Admin Ops", "Real-Time Syncing"],
    icon: Workflow,
  },
  {
    id: "pillar-comms",
    code: "03",
    title: "Intelligent Customer Communication",
    description:
      "Deploy AI-powered voice agents, email assistants, scheduling systems, and customer service automation.",
    highlights: ["AI Voice Reception", "Smart Email Assistants", "24/7 Client Care"],
    icon: Headphones,
  },
];

const VOICE_TRANSCRIPT = [
  {
    id: "v1",
    speaker: "CALLER",
    text: "Hi, are you still open? I need to reschedule tomorrow's consultation and confirm our order.",
    time: "11:42 PM",
  },
  {
    id: "v2",
    speaker: "AI AGENT",
    text: "Welcome — our team is off for the evening, but I can handle both right now. Thursday at 2:00 PM is open. Shall I move your booking?",
    time: "11:42 PM",
  },
  {
    id: "v3",
    speaker: "CALLER",
    text: "Yes, 2:00 PM works great. Can I also speak to someone about custom enterprise setup?",
    time: "11:43 PM",
  },
  {
    id: "v4",
    speaker: "AI AGENT",
    text: "Done. Confirmation sent to your inbox, and I've captured your enterprise request and scheduled a priority callback with staff.",
    time: "11:43 PM",
  },
];

const EMAIL_ITEMS = [
  {
    id: "e1",
    sender: "Elena Morales",
    subject: "Quote request — after-hours support coverage",
    tag: "Lead Captured",
    status: "Draft Ready",
    accent: "text-accent border-accent/35 bg-accent/10",
  },
  {
    id: "e2",
    sender: "Marcus Bennett",
    subject: "Order #4821 modification before dispatch",
    tag: "Order Desk",
    status: "Auto-Processed",
    accent: "text-violet-300 border-violet-400/35 bg-violet-500/15",
  },
  {
    id: "e3",
    sender: "Priya Nair",
    subject: "Reschedule Friday onboarding briefing",
    tag: "Scheduling",
    status: "Confirmed",
    accent: "text-emerald-300 border-emerald-400/35 bg-emerald-500/12",
  },
];

const SCHEDULE_SLOTS = [
  { id: "s1", time: "09:00 AM", title: "Discovery Consultation", channel: "AI Voice", state: "Confirmed" },
  { id: "s2", time: "11:30 AM", title: "Order Review & Follow-Up", channel: "AI Email", state: "Reminder Sent" },
  { id: "s3", time: "02:00 PM", title: "Rescheduled Strategy Call", channel: "After-Hours", state: "Auto-Booked" },
  { id: "s4", time: "04:15 PM", title: "Staff Escalation Briefing", channel: "Priority Route", state: "Queued" },
];

const ORDER_ITEMS = [
  { id: "o1", ref: "ORD-9041", item: "Standard Service Package", source: "Phone Call", stage: "Confirmed" },
  { id: "o2", ref: "ORD-9042", item: "Express Replenishment Request", source: "Email Inbox", stage: "Processing" },
  { id: "o3", ref: "ORD-9043", item: "Custom Business Inquiry Order", source: "Web Form", stage: "Routed to Staff" },
];

const NETWORK_NODES = [
  { id: "n-voice", label: "Voice Agent", role: "Inbound Calls & Escalations", icon: PhoneCall },
  { id: "n-email", label: "Email Assistant", role: "Triage & Instant Replies", icon: Mail },
  { id: "n-sched", label: "Schedule Engine", role: "Bookings & Reminders", icon: CalendarClock },
  { id: "n-order", label: "Order Processor", role: "Requests & Status Updates", icon: PackageCheck },
  { id: "n-lead", label: "Lead Capture", role: "Qualification & Follow-Ups", icon: UserPlus },
  { id: "n-human", label: "Human Handoff", role: "Complex Case Routing", icon: PhoneForwarded },
];

const WAVE_HEIGHTS = [24, 58, 38, 86, 62, 100, 48, 76, 92, 42, 68, 84, 34, 72, 95, 52, 64, 32, 78, 46, 26];

type AiAutomationSystems3DProps = {
  className?: string;
  ctaHref?: string;
  founderHref?: string;
};

const VoicePreview = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-5">
    {/* Futuristic AI voice waveform bar display */}
    <div className="relative overflow-hidden rounded-[var(--radius-image)] border border-violet-300/20 bg-black/55 px-5 py-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex size-2.5 items-center justify-center">
            <div className="absolute size-2.5 animate-ping rounded-full bg-violet-400/60 motion-reduce:hidden" />
            <div className="relative size-2 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(167,139,250,0.95)]" />
          </div>
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-violet-200">
            AI Voice Interface · After-Hours Call
          </p>
        </div>
        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
          24/7 Live
        </p>
      </div>
      <div aria-hidden="true" className="flex h-12 items-center justify-between gap-1">
        {WAVE_HEIGHTS.map((height, idx) => (
          <motion.div
            key={`bar-${idx}-${height}`}
            animate={
              reduce
                ? undefined
                : {
                    scaleY: [0.35, height / 100, 0.45, Math.max(0.28, (height * 0.72) / 100), 0.35],
                  }
            }
            transition={{
              duration: 1.5 + (idx % 5) * 0.24,
              repeat: Infinity,
              ease: "easeInOut",
              delay: idx * 0.05,
            }}
            style={{ height: "100%", originY: 0.5 }}
            className={cn(
              "w-1 flex-1 rounded-full",
              idx % 3 === 0
                ? "bg-gradient-to-t from-violet-500 via-accent to-violet-200"
                : "bg-gradient-to-t from-purple-700 via-violet-400 to-violet-100",
            )}
          />
        ))}
      </div>
    </div>

    {/* Automated conversation preview */}
    <div className="flex flex-col gap-2.5">
      {VOICE_TRANSCRIPT.map((entry, idx) => {
        const isAi = entry.speaker === "AI AGENT";
        return (
          <motion.div
            key={entry.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EXPO_OUT, delay: idx * 0.06 }}
            className={cn(
              "rounded-[var(--radius-image)] border px-4 py-2.5",
              isAi
                ? "border-violet-400/25 bg-violet-500/[0.09] text-foreground"
                : "border-border bg-card/60 text-foreground/85",
            )}
          >
            <div className="mb-1 flex items-center justify-between gap-2">
              <p
                className={cn(
                  "font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em]",
                  isAi ? "text-violet-300" : "text-accent",
                )}
              >
                {entry.speaker}
              </p>
              <p className="font-mono text-[0.625rem] text-muted-foreground">{entry.time}</p>
            </div>
            <p className="text-[length:var(--text-small)] leading-[1.5] text-foreground/88">
              {entry.text}
            </p>
          </motion.div>
        );
      })}
    </div>
  </div>
);

const EmailPreview = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center justify-between border-b border-border pb-3">
      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-violet-200">
        Email Management Dashboard
      </p>
      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground">
        Auto-Triage Enabled
      </p>
    </div>
    {EMAIL_ITEMS.map((mail, idx) => (
      <motion.div
        key={mail.id}
        initial={reduce ? false : { opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: EXPO_OUT, delay: idx * 0.06 }}
        className="flex flex-col gap-2 rounded-[var(--radius-image)] border border-border bg-black/45 p-4 transition-colors hover:border-violet-400/35"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[length:var(--text-small)] font-semibold text-foreground">{mail.sender}</p>
          <p
            className={cn(
              "rounded-full border px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em]",
              mail.accent,
            )}
          >
            {mail.status}
          </p>
        </div>
        <p className="text-[length:var(--text-small)] text-foreground/78">{mail.subject}</p>
        <div className="flex items-center justify-between gap-2 pt-1">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
            Route · {mail.tag}
          </p>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-violet-300">
            Instant Reply Prepared
          </p>
        </div>
      </motion.div>
    ))}
    <div className="rounded-[var(--radius-image)] border border-violet-300/20 bg-violet-500/[0.08] p-3.5">
      <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-violet-300">
        Automated Follow-Up Queue
      </p>
      <p className="mt-1 text-[length:var(--text-small)] text-foreground/82">
        Unanswered inquiries receive polite, context-aware responses and lead follow-ups automatically — nights, weekends, and holidays.
      </p>
    </div>
  </div>
);

const SchedulePreview = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center justify-between border-b border-border pb-3">
      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-violet-200">
        Appointment Scheduling System
      </p>
      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
        Reminders Synced
      </p>
    </div>
    <div className="grid grid-cols-5 gap-2 pb-1">
      {[
        { day: "MON", num: "12", active: false },
        { day: "TUE", num: "13", active: false },
        { day: "WED", num: "14", active: true },
        { day: "THU", num: "15", active: false },
        { day: "FRI", num: "16", active: false },
      ].map((d) => (
        <div
          key={d.day}
          className={cn(
            "flex flex-col items-center rounded-[var(--radius-image)] border py-2",
            d.active
              ? "border-accent/55 bg-accent/15 text-foreground"
              : "border-border bg-black/40 text-muted-foreground",
          )}
        >
          <p className="font-mono text-[0.625rem] tracking-[0.14em]">{d.day}</p>
          <p className="mt-0.5 text-[length:var(--text-small)] font-semibold">{d.num}</p>
        </div>
      ))}
    </div>
    <div className="flex flex-col gap-2.5">
      {SCHEDULE_SLOTS.map((slot, idx) => (
        <motion.div
          key={slot.id}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EXPO_OUT, delay: idx * 0.05 }}
          className="flex items-center justify-between gap-3 rounded-[var(--radius-image)] border border-border bg-black/45 px-4 py-3"
        >
          <div className="min-w-0">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-accent">
              {slot.time} · {slot.channel}
            </p>
            <p className="truncate text-[length:var(--text-small)] font-medium text-foreground">
              {slot.title}
            </p>
          </div>
          <p className="shrink-0 rounded-full border border-violet-300/25 bg-violet-500/12 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-violet-200">
            {slot.state}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
);

const OrdersPreview = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center justify-between border-b border-border pb-3">
      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-violet-200">
        Order Management Interface
      </p>
      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
        24/7 Intake
      </p>
    </div>
    {ORDER_ITEMS.map((order, idx) => (
      <motion.div
        key={order.id}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EXPO_OUT, delay: idx * 0.06 }}
        className="flex flex-col gap-2.5 rounded-[var(--radius-image)] border border-border bg-black/45 p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 aria-hidden="true" className="size-4 text-accent" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-foreground">
              {order.ref}
            </p>
          </div>
          <p className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-accent">
            {order.stage}
          </p>
        </div>
        <p className="text-[length:var(--text-small)] text-foreground/88">{order.item}</p>
        <div className="flex items-center gap-2">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
            Captured Via {order.source}
          </p>
          <div aria-hidden="true" className="h-px flex-1 bg-border" />
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-violet-300">
            Receipt Sent
          </p>
        </div>
      </motion.div>
    ))}
    <div className="grid grid-cols-3 gap-2 pt-1">
      {[
        { k: "step-1", label: "Received", active: true },
        { k: "step-2", label: "Verified", active: true },
        { k: "step-3", label: "Fulfilled", active: false },
      ].map((step) => (
        <div
          key={step.k}
          className={cn(
            "rounded-[var(--radius-image)] border px-3 py-2 text-center font-mono text-[0.625rem] uppercase tracking-[0.14em]",
            step.active
              ? "border-violet-400/35 bg-violet-500/15 text-violet-200"
              : "border-border bg-black/30 text-muted-foreground",
          )}
        >
          {step.label}
        </div>
      ))}
    </div>
  </div>
);

const NetworkPreview = ({ reduce }: { reduce: boolean }) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center justify-between border-b border-border pb-3">
      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-violet-200">
        Interconnected AI Agents
      </p>
      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
        Unified Core
      </p>
    </div>
    <div className="rounded-[var(--radius-image)] border border-accent/35 bg-gradient-to-r from-violet-500/15 via-black/60 to-accent/12 p-4">
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-accent/45 bg-accent/15 text-accent shadow-[0_0_16px_rgba(230,207,156,0.28)]">
          <Cpu aria-hidden="true" className="size-5" />
        </div>
        <div>
          <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.16em] text-foreground">
            24/7 AI Business Runner Core
          </p>
          <p className="text-[length:var(--text-small)] text-foreground/75">
            Routes context between every specialized agent and escalates to staff when needed.
          </p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {NETWORK_NODES.map((node, idx) => {
        const Icon = node.icon;
        return (
          <motion.div
            key={node.id}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: EXPO_OUT, delay: idx * 0.045 }}
            className="flex items-center gap-3 rounded-[var(--radius-image)] border border-border bg-black/45 px-3.5 py-3"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-image)] border border-violet-300/25 bg-violet-500/15 text-violet-200">
              <Icon aria-hidden="true" className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[length:var(--text-small)] font-medium text-foreground">
                {node.label}
              </p>
              <p className="truncate font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted-foreground">
                {node.role}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>
);

const AiAutomationSystems3D = ({
  className,
  ctaHref = "#contact-form-portrait",
  founderHref = "#about",
}: AiAutomationSystems3DProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const [activeTab, setActiveTab] = useState<ConsoleTabId>("voice");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const auraY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["8%", "-8%"]);
  const coreParallax = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -24]);

  const currentTab = CONSOLE_TABS.find((t) => t.id === activeTab) ?? CONSOLE_TABS[0];

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 as const },
    transition: { duration: 0.85, ease: EXPO_OUT, delay },
  });

  return (
    <section
      ref={sectionRef}
      aria-label="AI Automation and Intelligent Business Systems"
      className={cn(
        "relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      {/* Atmospheric 3D-depth backdrop echoing KAIROS Systems violet & obsidian gold palette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(167,139,250,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.06) 1px, transparent 1px)",
            backgroundSize: "clamp(3.25rem, 6vw, 5.25rem) clamp(3.25rem, 6vw, 5.25rem)",
            maskImage: "radial-gradient(ellipse 85% 70% at 50% 30%, black 18%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 70% at 50% 30%, black 18%, transparent 80%)",
          }}
        />
        <motion.div
          style={{ y: auraY }}
          className="absolute right-[-10%] top-[8%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,rgba(109,40,217,0.09)_42%,transparent_72%)] blur-3xl will-change-transform"
        />
        <div className="absolute left-[-12%] top-[36%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(230,207,156,0.09)_0%,rgba(139,92,246,0.06)_48%,transparent_72%)] blur-3xl" />
        <div className="absolute bottom-[-12%] left-[25%] h-[28rem] w-[42rem] rounded-full bg-[radial-gradient(ellipse,rgba(124,58,237,0.14)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(3.5rem,6vw,5.5rem)]">
        {/* Section Header */}
        <div className="flex flex-col gap-[clamp(1.25rem,2.4vw,2rem)]">
          <motion.div {...fadeUp(0)} className="flex items-center gap-3">
            <div className="relative flex size-2 items-center justify-center">
              <div className="absolute size-2 animate-ping rounded-full bg-violet-400/55 motion-reduce:hidden" />
              <div className="relative size-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.95)]" />
            </div>
            <div className="h-px w-8 bg-gradient-to-r from-violet-400/80 to-transparent" />
            <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-violet-300/95">
              AI AUTOMATION &amp; INTELLIGENT BUSINESS SYSTEMS
            </p>
          </motion.div>

          <h2 className="flex max-w-[18ch] flex-col text-[length:clamp(2.85rem,1.75rem+4.1vw,5.25rem)] leading-[0.9] tracking-[-0.02em] [overflow-wrap:anywhere]">
            <ColorBlockReveal
              flow
              direction="right"
              colorClassName="bg-violet-500"
              delay={0.08}
              className="w-fit max-w-full"
              contentClassName="block pb-[0.06em]"
            >
              <div className="font-sans font-[800] uppercase text-foreground [font-stretch:78%]">
                YOUR BUSINESS DOESN&apos;T HAVE TO STOP
              </div>
            </ColorBlockReveal>
            <ColorBlockReveal
              flow
              direction="right"
              colorClassName="bg-accent"
              delay={0.2}
              className="w-fit max-w-full"
              contentClassName="block pb-[0.08em]"
            >
              <div className="bg-gradient-to-r from-violet-100 via-violet-300 to-accent bg-clip-text pr-[0.12em] font-serif font-normal italic uppercase tracking-[-0.01em] text-transparent [font-stretch:100%]">
                WHEN YOU DO.
              </div>
            </ColorBlockReveal>
          </h2>

          <motion.p
            {...fadeUp(0.16)}
            className="max-w-[60ch] text-[length:var(--text-body-lg)] font-normal leading-[1.68] text-foreground/82"
          >
            We design, develop, and deploy advanced AI agents and autonomous business systems that help companies operate more efficiently, reduce manual workloads, and serve customers around the clock.
          </motion.p>
        </div>

        {/* Interactive 3D Command Console + Live WebGL Neural Agent Core */}
        <div className="grid grid-cols-1 items-center gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          {/* Left: 3D-tilted Interactive Glassmorphic Command Center */}
          <motion.div {...fadeUp(0.12)} className="min-w-0">
            <TiltCard3D maxTilt={4} glareColor="rgba(167, 139, 250, 0.14)">
              <div className="relative rounded-[var(--radius-card)] bg-gradient-to-br from-violet-300/40 via-white/10 to-accent/30 p-px shadow-[0_2rem_5rem_-1.5rem_rgba(0,0,0,0.95),0_0_3.5rem_-1.25rem_rgba(139,92,246,0.28)]">
                <div className="relative flex flex-col gap-5 overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-[#08070b]/92 p-[clamp(1.15rem,2.4vw,1.85rem)] backdrop-blur-xl">
                  {/* Top hairline glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/75 to-transparent"
                  />

                  {/* Console Tabs */}
                  <div
                    role="tablist"
                    aria-label="AI system interface previews"
                    className="flex flex-wrap gap-2"
                  >
                    {CONSOLE_TABS.map((tab) => {
                      const Icon = tab.icon;
                      const selected = tab.id === activeTab;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveTab(tab.id)}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-all duration-300",
                            selected
                              ? "border-accent/60 bg-accent/15 text-foreground shadow-[0_0_18px_-6px_rgba(230,207,156,0.55)]"
                              : "border-border bg-black/40 text-muted-foreground hover:border-violet-400/40 hover:text-foreground",
                          )}
                        >
                          <Icon aria-hidden="true" className={cn("size-3.5", selected ? "text-accent" : "text-violet-300/75")} />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Preview Panel */}
                  <div className="min-h-[21rem]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={reduce ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: EXPO_OUT }}
                      >
                        {activeTab === "voice" && <VoicePreview reduce={reduce} />}
                        {activeTab === "email" && <EmailPreview reduce={reduce} />}
                        {activeTab === "schedule" && <SchedulePreview reduce={reduce} />}
                        {activeTab === "orders" && <OrdersPreview reduce={reduce} />}
                        {activeTab === "network" && <NetworkPreview reduce={reduce} />}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Status footer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3">
                    <div className="flex items-center gap-2">
                      <Sparkles aria-hidden="true" className="size-3.5 text-violet-300" />
                      <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground">
                        {currentTab.status}
                      </p>
                    </div>
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground/75">
                      Illustrative Workflow Preview
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Right: Live WebGL 3D Neural Agent Network Core */}
          <motion.div
            style={{ y: coreParallax }}
            className="relative mx-auto flex w-full max-w-[34rem] flex-col items-center will-change-transform"
          >
            <div className="relative aspect-square w-full">
              {/* Soft volumetric halo rings behind the WebGL stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(244,196,92,0.2)_0%,rgba(139,92,246,0.14)_46%,transparent_72%)] blur-2xl"
              />
              <AiNeuralCore3D
                activeIndex={currentTab.nodeIndex}
                ariaLabel={`3D Jarvis-style holographic AI interface highlighting ${currentTab.label}`}
                className="size-full"
              />

              {/* Subtle floating corner labels framing the 3D stage */}
              <div className="pointer-events-none absolute left-2 top-6 rounded-[var(--radius-image)] border border-violet-300/25 bg-black/55 px-3 py-2 shadow-[inset_0_1px_0_rgba(167,139,250,0.12)] backdrop-blur-md sm:left-4">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-violet-300">
                  Focus Node
                </p>
                <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                  {currentTab.label}
                </p>
              </div>
              <div className="pointer-events-none absolute bottom-6 right-2 rounded-[var(--radius-image)] border border-accent/30 bg-black/55 px-3 py-2 text-right shadow-[inset_0_1px_0_rgba(230,207,156,0.15)] backdrop-blur-md sm:right-4">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-accent">
                  Availability
                </p>
                <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                  24 / 7 / 365
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Solutions Heading */}
        <motion.div {...fadeUp(0.08)} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/80 to-transparent" />
            <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.22em] text-accent">
              OUR AI SOLUTIONS INCLUDE
            </p>
          </div>
          <h3 className="font-serif text-[length:clamp(2rem,1.4rem+2.2vw,3.35rem)] font-normal italic leading-[1.04] text-foreground">
            Autonomous Operations, Engineered Around Your Business
          </h3>
        </motion.div>

        {/* Flagship 3D Showcase: 24/7 AI Business Runner with all 9 capabilities */}
        <motion.div {...fadeUp(0.1)}>
          <TiltCard3D maxTilt={2.5} glareColor="rgba(167, 139, 250, 0.14)">
            <div className="relative rounded-[var(--radius-card)] bg-gradient-to-br from-violet-300/45 via-white/10 to-accent/35 p-px shadow-[0_2rem_5rem_-1.5rem_rgba(0,0,0,0.92),0_0_4rem_-1.5rem_rgba(139,92,246,0.28)]">
              <div className="relative overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-[#09080c]/95 p-[clamp(1.5rem,3.5vw,3rem)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.24)_0%,transparent_70%)] blur-2xl"
                />
                <div className="relative flex flex-col gap-[clamp(1.75rem,3vw,2.5rem)]">
                  <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                    <div className="flex max-w-[44rem] flex-col gap-3">
                      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-3 py-1">
                        <div className="size-1.5 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(167,139,250,0.95)]" />
                        <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-violet-200">
                          FLAGSHIP SYSTEM
                        </p>
                      </div>
                      <h3 className="font-sans text-[length:clamp(1.85rem,1.4rem+1.6vw,2.75rem)] font-[800] uppercase leading-[0.98] tracking-[-0.015em] text-foreground [font-stretch:82%]">
                        24/7 AI Business Runner
                      </h3>
                      <p className="text-[length:var(--text-body)] font-light leading-[1.68] text-foreground/78">
                        An intelligent virtual business operator that works around the clock, including weekends, holidays, and business off-days.
                      </p>
                    </div>
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.18em] text-accent lg:pb-1">
                      09 Core Capabilities
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {RUNNER_CAPABILITIES.map((cap, idx) => {
                      const Icon = cap.icon;
                      return (
                        <motion.div
                          key={cap.id}
                          initial={reduce ? false : { opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.55, ease: EXPO_OUT, delay: (idx % 3) * 0.05 }}
                          className="group flex items-start gap-3.5 rounded-[var(--radius-image)] border border-violet-300/15 bg-black/50 p-4 shadow-[inset_0_1px_0_rgba(167,139,250,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300/40 hover:bg-violet-500/[0.08]"
                        >
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-image)] border border-violet-300/25 bg-violet-500/15 text-violet-200 transition-colors duration-300 group-hover:border-accent/45 group-hover:bg-accent/15 group-hover:text-accent">
                            <Icon aria-hidden="true" className="size-4" />
                          </div>
                          <p className="pt-0.5 text-[length:var(--text-small)] leading-[1.52] text-foreground/86">
                            {cap.text}
                          </p>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>

        {/* Three Specialized AI Solution Pillar Cards in 3D Tilt Grid */}
        <div className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-3">
          {SOLUTION_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div key={pillar.id} {...fadeUp(0.08 + idx * 0.08)} className="h-full">
                <TiltCard3D maxTilt={6} className="h-full" glareColor="rgba(167, 139, 250, 0.16)">
                  <div className="relative h-full rounded-[var(--radius-card)] bg-gradient-to-br from-violet-300/30 via-white/8 to-accent/20 p-px shadow-[0_1.5rem_3.5rem_-1.25rem_rgba(0,0,0,0.9)]">
                    <div className="relative flex h-full flex-col gap-5 rounded-[calc(var(--radius-card)-1px)] bg-card/90 p-[clamp(1.5rem,2.6vw,2.1rem)] backdrop-blur-md">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex size-11 items-center justify-center rounded-[var(--radius-image)] border border-violet-300/25 bg-violet-500/15 text-violet-200 shadow-[inset_0_1px_0_rgba(167,139,250,0.16)]">
                          <Icon aria-hidden="true" className="size-5" />
                        </div>
                        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.2em] text-muted-foreground">
                          {pillar.code}
                        </p>
                      </div>

                      <div className="flex flex-col gap-3">
                        <h3 className="font-sans text-[length:var(--text-h3)] font-[800] uppercase leading-[1.05] tracking-[-0.01em] text-foreground [font-stretch:82%]">
                          {pillar.title}
                        </h3>
                        <p className="text-[length:var(--text-body)] font-light leading-[1.68] text-foreground/74">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="mt-auto flex flex-wrap gap-2 pt-3">
                        {pillar.highlights.map((item) => (
                          <p
                            key={item}
                            className="rounded-full border border-border bg-black/45 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-violet-200/85"
                          >
                            {item}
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

        {/* Our Mission Statement + Action Buttons */}
        <motion.div
          {...fadeUp(0.12)}
          className="relative overflow-hidden rounded-r-[var(--radius-card)] border-l-2 border-violet-400/90 bg-gradient-to-r from-violet-500/[0.14] via-purple-600/[0.06] to-accent/[0.08] px-[clamp(1.35rem,3vw,2.75rem)] py-[clamp(1.75rem,3.2vw,2.75rem)] shadow-[inset_0_1px_0_rgba(167,139,250,0.12)]"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex max-w-[44rem] flex-col gap-3">
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.22em] text-violet-300">
                OUR MISSION
              </p>
              <p className="font-serif text-[length:clamp(1.5rem,1.15rem+1.3vw,2.35rem)] font-normal italic leading-[1.22] text-foreground">
                Turn traditional businesses into intelligent, automated operations that can serve customers and manage essential workflows 24 hours a day, 7 days a week.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
              <a
                href={ctaHref}
                className="btn-primary inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Build Your System</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href={founderHref}
                className="btn-link whitespace-nowrap text-foreground/85 hover:text-accent"
              >
                Meet the Founder
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiAutomationSystems3D;
