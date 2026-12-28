import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  PhoneCall,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type Message = {
  id: string;
  speaker: "CALLER" | "VANTA AI";
  text: string;
  time: string;
};

type LeadState = {
  moveType: string;
  route: string;
  targetDate: string;
  size: string;
  specialNotes: string;
  action: string;
  status: string;
};

type Scenario = {
  id: string;
  label: string;
  badge: string;
  coreState: number;
  messages: Message[];
  lead: LeadState;
};

const SCENARIOS: Scenario[] = [
  {
    id: "after-hours",
    label: "After-Hours Local",
    badge: "9:14 PM · Inbound",
    coreState: 0,
    messages: [
      {
        id: "ah-1",
        speaker: "VANTA AI",
        text: "Thanks for calling Summit Moving. Our office is closed for the evening, but I can capture your move details and get your estimate scheduled right now. Are you planning a local or long-distance move?",
        time: "9:14 PM",
      },
      {
        id: "ah-2",
        speaker: "CALLER",
        text: "Local move — a 2-bedroom apartment on the 14th of next month from downtown to Oak Creek.",
        time: "9:14 PM",
      },
      {
        id: "ah-3",
        speaker: "VANTA AI",
        text: "Got it. Will there be stairs or elevator access at either location, and do you need packing help or just loading and transport?",
        time: "9:15 PM",
      },
      {
        id: "ah-4",
        speaker: "CALLER",
        text: "Service elevator at the current place, ground floor at the new one. Just loading and transport.",
        time: "9:15 PM",
      },
      {
        id: "ah-5",
        speaker: "VANTA AI",
        text: "Perfect. We have a virtual estimate slot open tomorrow at 10:30 AM or 2:00 PM. Which works better so I can lock that in and text your confirmation?",
        time: "9:16 PM",
      },
    ],
    lead: {
      moveType: "Local Residential",
      route: "Downtown → Oak Creek",
      targetDate: "14th of Next Month",
      size: "2-Bedroom Apartment",
      specialNotes: "Service elevator · Transport only",
      action: "Virtual Estimate Offered · 10:30 AM / 2:00 PM",
      status: "Qualified & Ready to Book",
    },
  },
  {
    id: "long-distance",
    label: "Long-Distance",
    badge: "12:08 PM · Overflow",
    coreState: 2,
    messages: [
      {
        id: "ld-1",
        speaker: "VANTA AI",
        text: "Thank you for calling Summit Moving. Our coordinators are currently on active lines — I can collect your move details right away so an estimator follows up with everything needed. Where are you moving from and to?",
        time: "12:08 PM",
      },
      {
        id: "ld-2",
        speaker: "CALLER",
        text: "Moving a 3-bedroom house from Chicago to Nashville around the end of June.",
        time: "12:08 PM",
      },
      {
        id: "ld-3",
        speaker: "VANTA AI",
        text: "That helps narrow it down. Do you have any large specialty items such as a piano, safe, or oversized artwork, and would you like full packing included?",
        time: "12:09 PM",
      },
      {
        id: "ld-4",
        speaker: "CALLER",
        text: "Yes, an upright piano and partial packing for the kitchen.",
        time: "12:09 PM",
      },
      {
        id: "ld-5",
        speaker: "VANTA AI",
        text: "Noted. I've flagged this as a long-distance relocation with an upright piano and partial packing. Your brief is queued for our interstate estimator, and I've sent an SMS summary for your records.",
        time: "12:10 PM",
      },
    ],
    lead: {
      moveType: "Long-Distance Interstate",
      route: "Chicago, IL → Nashville, TN",
      targetDate: "Late June",
      size: "3-Bedroom House",
      specialNotes: "Upright piano · Partial kitchen packing",
      action: "Interstate Estimator Callback Queued",
      status: "Captured & Confirmation Sent",
    },
  },
  {
    id: "urgent-escalation",
    label: "Urgent Escalation",
    badge: "7:42 AM · Priority",
    coreState: 3,
    messages: [
      {
        id: "ue-1",
        speaker: "VANTA AI",
        text: "Thanks for calling Summit Moving. How can I help with your move today?",
        time: "7:42 AM",
      },
      {
        id: "ue-2",
        speaker: "CALLER",
        text: "Our previous mover just canceled and we need to vacate our office suite by tomorrow afternoon. Can I speak to a real dispatcher?",
        time: "7:42 AM",
      },
      {
        id: "ue-3",
        speaker: "VANTA AI",
        text: "I understand how urgent that is — I won't promise a truck without dispatch confirmation. Let me grab your ZIP code and best callback number right now so I can alert our on-call coordinator immediately.",
        time: "7:43 AM",
      },
      {
        id: "ue-4",
        speaker: "CALLER",
        text: "We're in 78701, commercial office around 1,800 square feet. Call me back on this number.",
        time: "7:43 AM",
      },
      {
        id: "ue-5",
        speaker: "VANTA AI",
        text: "Got it — urgent commercial move flagged for 78701 with direct SMS alert sent to dispatch. A team member will call you back shortly.",
        time: "7:44 AM",
      },
    ],
    lead: {
      moveType: "Commercial · Urgent",
      route: "Origin ZIP 78701",
      targetDate: "Tomorrow Afternoon",
      size: "~1,800 sq ft Office Suite",
      specialNotes: "Prior mover canceled · Human requested",
      action: "Escalated to On-Call Dispatch via SMS",
      status: "Priority Human Handoff",
    },
  },
];

const QUICK_PROMPTS = [
  "I need to move a 3-bedroom house next month locally.",
  "Do you move upright pianos for an out-of-state move?",
  "Can I talk to a real dispatcher about a move tomorrow?",
];

const WAVE_BARS = [26, 62, 42, 88, 54, 96, 48, 78, 92, 38, 68, 84, 34, 72, 90, 50, 62, 30];

function generateSimulatedReply(input: string): { reply: string; patch: Partial<LeadState> } {
  const lower = input.toLowerCase();
  const patch: Partial<LeadState> = {};

  if (/human|person|real|dispatch|manager|speak to/.test(lower)) {
    return {
      reply:
        "Of course — I'll connect you with our team right away without making guesses about truck availability. What's the best ZIP code and callback number so our coordinator has full context?",
      patch: {
        action: "Immediate Human Escalation Queued",
        status: "Handoff Requested",
      },
    };
  }

  if (/long[- ]distance|out[- ]of[- ]state|interstate|cross[- ]country/.test(lower)) {
    patch.moveType = "Long-Distance Relocation";
  } else if (/office|commercial|business|suite/.test(lower)) {
    patch.moveType = "Commercial Move";
  } else if (/local|apartment|house|bedroom|condo/.test(lower)) {
    patch.moveType = "Local Residential";
  }

  if (/(\d)\s*[-]?\s*(br|bed|bedroom)/.test(lower)) {
    const match = lower.match(/(\d)\s*[-]?\s*(br|bed|bedroom)/);
    if (match) patch.size = `${match[1]}-Bedroom Residence`;
  }

  if (/piano|safe|pool table|fragile|art/.test(lower)) {
    patch.specialNotes = "Specialty item noted (verify crew gear)";
  } else if (/pack|boxes/.test(lower)) {
    patch.specialNotes = "Packing assistance requested";
  }

  if (/tomorrow|urgent|emergency|today|asap/.test(lower)) {
    patch.targetDate = "Urgent · Next 24-48 hrs";
    patch.action = "Urgent Alert Flagged for Dispatch";
    patch.status = "Priority Review";
    return {
      reply:
        "Since your timeline is urgent, I won't promise a slot automatically. I've captured your details and can alert our on-call dispatcher immediately — could you confirm your origin ZIP code?",
      patch,
    };
  }

  const dateMatch = input.match(
    /\b(next\s+month|next\s+week|this\s+weekend|weekend|(?:january|february|march|april|may|june|july|august|september|october|november|december)(?:\s+\d{1,2}(?:st|nd|rd|th)?)?|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i,
  );
  if (dateMatch) {
    const phrase = dateMatch[1].trim().replace(/\s+/g, " ");
    patch.targetDate = phrase.charAt(0).toUpperCase() + phrase.slice(1).toLowerCase();
  }

  if (Object.keys(patch).length > 0) {
    return {
      reply:
        "Got that noted in your move brief. To prepare your estimate, could you share the origin and destination ZIP codes along with any stair, elevator, or parking details? I can also hold a virtual walkthrough window.",
      patch: {
        ...patch,
        action: patch.action ?? "Estimate Walkthrough Ready to Book",
        status: patch.status ?? "Qualifying Lead",
      },
    };
  }

  return {
    reply:
      "Thanks for reaching out. I can qualify your move details and schedule an estimate right away — are you moving locally or out of state, and roughly how many bedrooms or rooms are we moving?",
    patch: {
      status: "Awaiting Move Details",
      action: "Discovery Question Sent",
    },
  };
}

const VantaInteractiveDemo = () => {
  const reduce = useReducedMotion() ?? false;
  const [mode, setMode] = useState<"scenarios" | "try">("scenarios");
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2);
  const [playing, setPlaying] = useState(false);

  const [customInput, setCustomInput] = useState("");
  const [customMessages, setCustomMessages] = useState<Message[]>([
    {
      id: "init-ai",
      speaker: "VANTA AI",
      text: "Thanks for calling Summit Moving. Try typing a moving question below — or tap a quick prompt — to see how Vanta responds and captures structured lead details.",
      time: "LIVE",
    },
  ]);
  const [customLead, setCustomLead] = useState<LeadState>({
    moveType: "Pending input",
    route: "Pending input",
    targetDate: "Pending input",
    size: "Pending input",
    specialNotes: "None yet",
    action: "Waiting for caller details",
    status: "Session Ready",
  });

  const [trySpeaking, setTrySpeaking] = useState(false);

  const chatFeedRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);
  const speakingTimerRef = useRef<number | null>(null);
  const nextMsgIdRef = useRef(1);
  const activeScenario = SCENARIOS[scenarioIdx] ?? SCENARIOS[0];

  useEffect(() => {
    if (mode !== "scenarios" || !playing) return;
    if (visibleCount >= activeScenario.messages.length) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, activeScenario.messages.length));
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [mode, playing, visibleCount, activeScenario.messages.length]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const feed = chatFeedRef.current;
    if (!feed) return;
    feed.scrollTop = feed.scrollHeight;
  }, [visibleCount, customMessages.length, mode]);

  useEffect(() => {
    return () => {
      if (speakingTimerRef.current !== null) {
        window.clearTimeout(speakingTimerRef.current);
      }
    };
  }, []);

  const selectScenario = (index: number) => {
    setScenarioIdx(index);
    setVisibleCount(2);
    setPlaying(true);
  };

  const handlePlayToggle = () => {
    if (visibleCount >= activeScenario.messages.length) {
      setVisibleCount(1);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  };

  const handleResetScenario = () => {
    setPlaying(false);
    setVisibleCount(1);
  };

  const submitPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const nowLabel = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const { reply, patch } = generateSimulatedReply(trimmed);
    const stamp = nextMsgIdRef.current;
    nextMsgIdRef.current += 1;
    setCustomMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, speaker: "CALLER", text: trimmed, time: nowLabel },
      { id: `a-${stamp}`, speaker: "VANTA AI", text: reply, time: nowLabel },
    ]);
    setCustomLead((prev) => ({ ...prev, ...patch }));
    setCustomInput("");

    if (speakingTimerRef.current !== null) {
      window.clearTimeout(speakingTimerRef.current);
    }
    setTrySpeaking(true);
    speakingTimerRef.current = window.setTimeout(() => {
      setTrySpeaking(false);
      speakingTimerRef.current = null;
    }, 2400);
  };

  const handleCustomSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitPrompt(customInput);
  };

  const displayedMessages =
    mode === "scenarios" ? activeScenario.messages.slice(0, visibleCount) : customMessages;
  const displayedLead = mode === "scenarios" ? activeScenario.lead : customLead;
  const isSpeaking =
    mode === "scenarios"
      ? playing && displayedMessages[displayedMessages.length - 1]?.speaker === "VANTA AI"
      : trySpeaking;

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.14 as const },
    transition: { duration: 0.8, ease: EXPO_OUT, delay },
  });

  return (
    <section
      aria-label="Interactive AI Receptionist Demo"
      className="relative overflow-x-clip bg-deep/55 py-[var(--section-space)] text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
        <div className="absolute right-[-10%] top-[20%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(155,130,243,0.16)_0%,transparent_72%)] blur-3xl" />
        <div className="absolute left-[-12%] bottom-[12%] h-[32rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(216,219,226,0.07)_0%,transparent_72%)] blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,4.5vw,3.75rem)]">
        {/* Heading + Mode Switch */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-[clamp(1.1rem,2vw,1.6rem)]">
            <motion.div {...fadeUp(0)} className="flex items-center gap-3">
              <Sparkles aria-hidden="true" className="size-3.5 text-accent" />
              <div aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent/80 to-transparent" />
              <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.22em] text-accent">
                INTERACTIVE AI DEMO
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
                  Experience the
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
                  AI Receptionist.
                </span>
              </ColorBlockReveal>
            </h2>
          </div>

          <motion.div
            {...fadeUp(0.14)}
            className="inline-flex w-fit rounded-full border border-border bg-card p-1"
            role="tablist"
            aria-label="Demo mode switcher"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "scenarios"}
              onClick={() => setMode("scenarios")}
              className={cn(
                "cursor-pointer rounded-full px-4 py-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors",
                mode === "scenarios"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Guided Scenarios
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "try"}
              onClick={() => setMode("try")}
              className={cn(
                "cursor-pointer rounded-full px-4 py-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors",
                mode === "try"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Test Your Prompt
            </button>
          </motion.div>
        </div>

        {/* Interactive Console Shell */}
        <motion.div
          {...fadeUp(0.12)}
          className="overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-primary/30 via-border to-accent/35 p-px shadow-[0_2rem_5rem_-1.5rem_rgba(0,0,0,0.95)]"
        >
          <div className="grid grid-cols-1 divide-y divide-border/80 rounded-[calc(var(--radius-card)-1px)] bg-[#09090d] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:divide-x lg:divide-y-0">
            {/* Left — Live Voice Call Transcript & Prompt Tester */}
            <div className="flex min-w-0 flex-col p-[clamp(1.25rem,2.5vw,2rem)]">
              {/* Top Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex size-2.5 items-center justify-center">
                    <div className="absolute size-2.5 animate-ping rounded-full bg-accent/55 motion-reduce:hidden" />
                    <div className="relative size-2 rounded-full bg-accent" />
                  </div>
                  <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-foreground">
                    {mode === "scenarios" ? activeScenario.badge : "Interactive Prompt Simulation"}
                  </p>
                </div>

                <p className="rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-muted-foreground">
                  Sample Simulation
                </p>
              </div>

              {/* Scenario Selector + Waveform */}
              {mode === "scenarios" && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {SCENARIOS.map((sc, idx) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => selectScenario(idx)}
                        className={cn(
                          "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors",
                          idx === scenarioIdx
                            ? "border-accent/60 bg-accent/15 text-foreground"
                            : "border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                        )}
                      >
                        {sc.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlayToggle}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-3 py-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-primary/20"
                    >
                      <Play aria-hidden="true" className="size-3 text-accent" />
                      <span>
                        {playing
                          ? "Pause"
                          : visibleCount >= activeScenario.messages.length
                            ? "Replay"
                            : "Play Call"}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetScenario}
                      aria-label="Reset scenario"
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      <RotateCcw aria-hidden="true" className="size-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Voice Waveform Strip */}
              <div className="mt-4 flex items-center gap-4 rounded-[var(--radius-image)] border border-border/80 bg-deep/75 px-4 py-3">
                <PhoneCall aria-hidden="true" className="size-4 shrink-0 text-accent" />
                <div aria-hidden="true" className="flex h-7 flex-1 items-center justify-between gap-1">
                  {WAVE_BARS.map((h, i) => (
                    <motion.div
                      key={`w-${i}-${h}`}
                      animate={
                        reduce || !isSpeaking
                          ? { scaleY: 0.25 }
                          : {
                              scaleY: [0.3, h / 100, 0.4, Math.max(0.28, (h * 0.7) / 100), 0.3],
                            }
                      }
                      transition={{
                        duration: 1.4 + (i % 4) * 0.22,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.04,
                      }}
                      style={{ height: "100%", originY: 0.5 }}
                      className={cn(
                        "w-1 flex-1 rounded-full",
                        i % 3 === 0
                          ? "bg-gradient-to-t from-accent/60 via-accent to-foreground"
                          : "bg-gradient-to-t from-primary/30 via-primary/70 to-foreground/90",
                      )}
                    />
                  ))}
                </div>
                <p className="hidden font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground sm:block">
                  {isSpeaking ? "AI Speaking" : "Standby"}
                </p>
              </div>

              {/* Conversation Feed */}
              <div
                ref={chatFeedRef}
                className="mt-4 flex max-h-[21rem] min-h-[16rem] flex-col gap-3 overflow-y-auto pr-1"
              >
                <AnimatePresence initial={false}>
                  {displayedMessages.map((msg) => {
                    const isAi = msg.speaker === "VANTA AI";
                    return (
                      <motion.div
                        key={msg.id}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, ease: EXPO_OUT }}
                        className={cn(
                          "rounded-[var(--radius-image)] border px-4 py-3",
                          isAi
                            ? "border-accent/25 bg-accent/[0.08] text-foreground"
                            : "border-border bg-card/85 text-foreground/90",
                        )}
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <p
                            className={cn(
                              "font-mono text-[0.625rem] font-semibold uppercase tracking-[0.18em]",
                              isAi ? "text-accent" : "text-primary/80",
                            )}
                          >
                            {msg.speaker}
                          </p>
                          <p className="font-mono text-[0.625rem] text-muted-foreground">
                            {msg.time}
                          </p>
                        </div>
                        <p className="text-[length:var(--text-small)] font-light leading-[1.6] text-foreground/92">
                          {msg.text}
                        </p>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Custom Prompt Input */}
              {mode === "try" && (
                <div className="mt-4 flex flex-col gap-3 border-t border-border/80 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => submitPrompt(prompt)}
                        className="cursor-pointer rounded-full border border-border bg-card/70 px-3 py-1.5 text-left text-[0.75rem] text-muted-foreground transition-colors hover:border-accent/45 hover:text-foreground"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleCustomSubmit} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder="Type a moving customer question..."
                      aria-label="Test a moving customer question"
                      className="min-h-[2.85rem] flex-1 rounded-[var(--radius-button)] border border-border bg-deep px-4 text-[length:var(--text-small)] text-foreground outline-none placeholder:text-muted-foreground/70 focus:border-accent/60"
                    />
                    <button
                      type="submit"
                      aria-label="Send simulated message"
                      className="btn-primary min-h-[2.85rem] px-4"
                    >
                      <Send aria-hidden="true" className="size-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Right — Live Structured Lead Output Card */}
            <div className="flex flex-col justify-between gap-6 bg-card/45 p-[clamp(1.25rem,2.5vw,2rem)]">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2 border-b border-border/80 pb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 aria-hidden="true" className="size-4 text-accent" />
                    <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-foreground">
                      Live Lead Capture
                    </p>
                  </div>
                  <p className="rounded-full border border-accent/35 bg-accent/12 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent">
                    {displayedLead.status}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {[
                    { k: "moveType", label: "Move Type", value: displayedLead.moveType },
                    { k: "route", label: "Origin → Destination", value: displayedLead.route },
                    { k: "targetDate", label: "Target Date", value: displayedLead.targetDate },
                    { k: "size", label: "Home / Office Size", value: displayedLead.size },
                    { k: "specialNotes", label: "Access & Special Items", value: displayedLead.specialNotes },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="rounded-[var(--radius-image)] border border-border/80 bg-deep/75 px-3.5 py-2.5"
                    >
                      <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[length:var(--text-small)] font-medium text-foreground">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[var(--radius-image)] border border-primary/20 bg-secondary/75 px-3.5 py-3">
                  <div className="flex items-center gap-2">
                    {displayedLead.status.includes("Handoff") ? (
                      <UserCheck aria-hidden="true" className="size-3.5 text-accent" />
                    ) : (
                      <CalendarCheck aria-hidden="true" className="size-3.5 text-accent" />
                    )}
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-accent">
                      Next Automated Action
                    </p>
                  </div>
                  <p className="mt-1 text-[length:var(--text-small)] text-foreground/95">
                    {displayedLead.action}
                  </p>
                </div>
              </div>

              <a
                href="#book-demo"
                className="btn-primary w-full justify-center py-3 text-[0.875rem] tracking-[0.06em]"
              >
                <span className="btn-label">Test On Your Own Line</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VantaInteractiveDemo;
