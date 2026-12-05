"use client";

import { useEffect, useRef, useState } from "react";
import { DrerMark } from "./brand";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Layers3,
  Monitor,
  Mic,
  CalendarDays,
  Bell,
  WandSparkles,
  Repeat2,
  MousePointer2,
  FolderOpen,
  AppWindow,
  Globe,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

const repo = "https://github.com/apreezofficial/drer";
const docs = `${repo}/tree/main/aura-os/electron`;
const kernelDocs = `${repo}/blob/main/aura-os/docs/run.md`;
const overlay = `${repo}/tree/main/aura-os/electron`;
const command = "git clone https://github.com/apreezofficial/drer.git";

function Arrow() {
  return <ArrowUpRight size={16} aria-hidden="true" />;
}
function CopyCommand({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setFailed(false);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setFailed(true);
    }
  }
  return (
    <div className={`copy-command ${compact ? "compact" : ""}`}>
      <span>Get the source</span>
      <div>
        <code>
          <b>git</b> clone https://github.com/apreezofficial/drer.git
        </code>
        <button
          onClick={copy}
          aria-label={copied ? "Command copied" : "Copy clone command"}
          title={failed ? command : "Copy command"}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
      </div>
      <span className="sr-only" role="status">
        {copied
          ? "Clone command copied."
          : failed
            ? `Copy unavailable. ${command}`
            : ""}
      </span>
    </div>
  );
}
function AnimatedTitle() {
  const text = "Give DRER a goal. Get your time back.";
  let offset = 0;
  return (
    <h1 aria-label={text}>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => {
          const start = offset;
          offset += word.length + 1;
          return (
            <span className="title-word" key={i}>
              {word.split("").map((letter, j) => (
                <span
                  className="title-character"
                  style={{ animationDelay: `${100 + (start + j) * 22}ms` }}
                  key={j}
                >
                  {letter}
                </span>
              ))}
              &nbsp;
            </span>
          );
        })}
      </span>
      <span className="title-caret" aria-hidden="true" />
    </h1>
  );
}

function AgentWorkspace() {
  const [goal, setGoal] = useState("Get me ready for tomorrow");
  const [started, setStarted] = useState(false);
  return (
    <div className="agent-workspace" aria-label="DRER agent workspace concept">
      <div className="agent-window-bar"><span /><span /><span /><b>DRER <i>AGENT WORKSPACE</i></b><span className="agent-window-status"><em /> READY</span></div>
      <div className="agent-workspace-body">
        <aside className="agent-rail"><DrerMark /><span className="agent-rail-active"><Sparkles size={17} /></span><span><Layers3 size={16} /></span><span><CalendarDays size={16} /></span><span><FolderOpen size={16} /></span><div /></aside>
        <div className="agent-main-panel">
          <div className="agent-greeting"><span className="agent-kicker"><span /> YOUR DESKTOP ASSISTANT</span><h2>What would you like<br />off your plate?</h2><p>Start with an outcome. DRER can help plan the steps with you.</p></div>
          <div className="agent-prompt-box"><label htmlFor="agent-goal">YOUR GOAL</label><textarea id="agent-goal" rows={2} value={goal} onChange={(e) => {setGoal(e.target.value); setStarted(false);}} /><button aria-label="Plan this goal" onClick={() => setStarted(true)}><ArrowRight size={17} /></button></div>
          <div className="agent-suggestions"><span>TRY</span>{["Plan my week", "Remember a deadline", "Research a topic"].map((x) => <button key={x} onClick={() => {setGoal(x); setStarted(false);}}>{x}<ArrowUpRight size={12} /></button>)}</div>
        </div>
        <div className="agent-plan-panel">
          <div className="agent-plan-heading"><span>WORKSPACE</span><span>CONCEPT</span></div>
          <div className="agent-plan-title"><div className="agent-plan-icon"><Sparkles size={16} /></div><div><b>{started ? "A plan is taking shape" : "A clear plan, together"}</b><small>{started ? "Example flow · confirm each action" : "A direction for DRER"}</small></div></div>
          <div className="agent-plan-list">
            {[["01", "Understand the request", "Clarify what matters"], ["02", "Gather the right context", "Apps · files · screen"], ["03", "Show the next actions", "You stay in control"]].map(([n, title, sub]) => <div key={n}><span>{n}</span><p>{title}<small>{sub}</small></p><ArrowRight size={13} /></div>)}
          </div>
          <div className="agent-plan-foot"><ShieldCheck size={15} /><span>Actions should be visible<br />and yours to approve.</span></div>
        </div>
      </div>
      <div className="agent-workspace-caption"><span><i /> DRER, IN DEVELOPMENT</span><span>A GOAL IS THE STARTING POINT</span></div>
    </div>
  );
}
function ScrollType({
  text,
  intro = false,
  className,
}: {
  text: string;
  intro?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  let offset = 0;
  return (
    <p
      ref={ref}
      className={`${className ?? (intro ? "feature-intro-text" : "feature-description")} scroll-type ${seen ? "has-entered" : ""}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => {
          const start = offset;
          offset += word.length + 1;
          return (
            <span className="scroll-word" key={i}>
              {word.split("").map((char, j) => (
                <span
                  key={j}
                  className="scroll-char"
                  style={
                    {
                      "--char-delay": `${(start + j) * (intro ? 15 : 5)}ms`,
                    } as React.CSSProperties
                  }
                >
                  {char}
                </span>
              ))}{" "}
            </span>
          );
        })}
      </span>
      {intro && <span className="intro-cursor" aria-hidden="true" />}
    </p>
  );
}
function FeatureIntroduction() {
  const icons = [
    Mic,
    CalendarDays,
    Bell,
    Repeat2,
    FolderOpen,
    WandSparkles,
    Code2,
    Sparkles,
    Globe,
    Monitor,
    AppWindow,
    Terminal,
    MousePointer2,
    Layers3,
    Mic,
  ];
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibility = new IntersectionObserver(([entry]) => {
      node.dataset.waveActive = String(entry.isIntersecting);
    });
    visibility.observe(node);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduce.matches) return;
      const r = node.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const progress = Math.max(
        0,
        Math.min(1, (innerHeight - r.top) / (innerHeight + r.height)),
      );
      node.style.setProperty("--strip-travel", `${-150 * progress}px`);
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    update();
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      cancelAnimationFrame(frame);
      visibility.disconnect();
    };
  }, []);
  return (
    <div className="feature-introduction" ref={ref}>
      <div className="feature-orbit-strip" aria-hidden="true">
        <div className="feature-orbit-track">
          {icons.map((Icon, i) => (
            <div
              className="feature-orbit"
              key={i}
              style={
                { "--orbit-delay": `${-i * 0.48}s` } as React.CSSProperties
              }
            >
              <Icon strokeWidth={1.4} />
            </div>
          ))}
        </div>
      </div>
      <div className="section-container">
        <ScrollType
          intro
          text="DRER is an open-source assistant for your computer and connected tools. Call it to plan your day, remember what matters, automate a routine, or build your next idea."
        />
      </div>
    </div>
  );
}
export function BuildVisual() {
  const [view, setView] = useState("preview");
  return (
    <div className="build-visual">
      <div className="build-tabs">
        <span>
          <WandSparkles size={14} /> habit-tracker
        </span>
        <div>
          <button
            aria-pressed={view === "code"}
            onClick={() => setView("code")}
          >
            Code
          </button>
          <button
            aria-pressed={view === "preview"}
            onClick={() => setView("preview")}
          >
            Preview
          </button>
        </div>
      </div>
      {view === "preview" ? (
        <div className="habit-preview">
          <span className="tiny-label">YOUR DAILY MOMENTUM</span>
          <h4>A little better, every day.</h4>
          {[
            "Read for 20 minutes",
            "Go for a walk",
            "Build something small",
          ].map((habit, i) => (
            <div className="habit-row" key={habit}>
              <span>{habit}</span>
              <div>
                {Array.from({ length: 5 }, (_, j) => (
                  <i key={j} className={j < 4 - i ? "done" : ""}>
                    {j < 4 - i ? <Check size={9} /> : null}
                  </i>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <pre className="build-code">
          <code>
            {
              'const habits = [\n  "Read for 20 minutes",\n  "Go for a walk",\n  "Build something small"\n];\n\n// Describe → build → preview → refine'
            }
          </code>
        </pre>
      )}
      <div className="build-footer">
        <span className="online-dot" /> Illustrative app · software-building
        tools planned
      </div>
    </div>
  );
}
export function PlatformVisual() {
  const [platform, setPlatform] = useState("Windows");
  return (
    <div className="backend-visual">
      <div className="backend-menu">
        <span className="tiny-label">YOUR OPERATING SYSTEM</span>
        {[
          {
            name: "Windows",
            detail: "Electron · NSIS build target",
            tag: "WIN",
          },
          { name: "macOS", detail: "Electron · DMG build target", tag: "MAC" },
          {
            name: "Linux",
            detail: "Electron · AppImage build target",
            tag: "LINUX",
          },
        ].map((x) => (
          <button
            key={x.name}
            className={platform === x.name ? "active" : ""}
            onClick={() => setPlatform(x.name)}
          >
            <span>
              {x.name}
              <small>{x.detail}</small>
            </span>
            <span className="backend-badge">
              {platform === x.name ? <Check size={12} /> : x.tag}
            </span>
          </button>
        ))}
      </div>
      <div className="backend-composer">
        <Monitor size={14} />
        {platform} · same DRER direction
        <ArrowRight size={14} />
      </div>
      <div className="backend-status">
        <span className="online-dot" />
        Build from source · platform validation in progress
      </div>
    </div>
  );
}
const faqItems = [
  [
    "What is DRER?",
    "DRER is the open-source assistant we are building for your computer and connected tools. Call it by name or type what you need: plan your week, create a reminder, automate a routine, build an app, or get help across your desktop. Screen understanding is one capability, not the whole product.",
  ],
  [
    "Is this only for Mac?",
    "No. Windows, macOS, and Linux are all part of the product direction. The Electron project has NSIS, DMG, and AppImage build targets. Each platform still needs its own permission handling, integration work, and testing; these are build targets, not a claim of fully tested releases.",
  ],
  [
    "Can DRER already control my entire computer?",
    "Not yet. The current prototype captures a screen on request and returns an AI explanation. Wake-word activation, calendar and reminder connections, recurring automations, vibe-building, and desktop actions are planned development stages. The interactive examples show that product direction.",
  ],
  [
    "Can I call DRER by name?",
    "That is the intended experience: use a wake phrase, a shortcut, or text to make a request. Voice activation is planned, and its microphone controls and platform-specific behavior still need to be built.",
  ],
  [
    "What could I automate or build?",
    "The planned workflows include scheduling events, creating reminders, preparing recurring briefings, working across apps and files, and building websites or small applications from a description. Connected services will need explicit setup; the website examples do not create real events, reminders, or projects.",
  ],
  [
    "How is DRER different from AuraOS?",
    "DRER is the desktop assistant for an existing operating system. AuraOS is the separate, long-term research project: an AI-native operating system built from the kernel up. You do not need to boot or install AuraOS to explore the desktop assistant.",
  ],
  [
    "What happens to my screen capture?",
    "The existing desktop prototype sends a screenshot to Groq for analysis when you invoke it, using your API key. It does not process the screenshot entirely on your device. Local inference and additional provider choices are future possibilities.",
  ],
  [
    "How do I try it or contribute?",
    "Open the source repository and follow the desktop setup instructions in aura-os/electron. Install the dependencies, configure your Groq API key, and run the prototype. You can contribute to screen understanding, platform integrations, the agent loop, or the interface.",
  ],
  [
    "Will I stay in control?",
    "That is the design goal. The agent should make its progress visible, let you interrupt it, and ask before consequential actions such as sending a message or deleting a file. These controls will be developed alongside desktop actions.",
  ],
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="faq section-container" id="faq">
      <h2>Common questions</h2>
      <div className="faq-list">
        {faqItems.map(([q, a], i) => (
          <div className={`faq-item ${open === i ? "open" : ""}`} key={q}>
            <h3>
              <button
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {q}
                <span aria-hidden="true">{open === i ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={`faq-${i}`} className="faq-answer" inert={open !== i}>
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <a href={docs} className="button button-outline">
        Explore the documentation <Arrow />
      </a>
    </section>
  );
}
const features: Feature[] = [
  {
    id: "companion",
    kicker: "01 / CALL YOUR ASSISTANT",
    title: <>Just say, “Hey DRER.”</>,
    text: "Start with a wake phrase, a shortcut, or a typed request. DRER is being built to understand your intent and help across your desktop and connected tools, whether you are planning your day or starting something new.",
    cta: "Explore the current prototype",
    href: overlay,
    tone: "soft",
  },
  {
    id: "calendar",
    kicker: "02 / PLAN, REMEMBER, AUTOMATE",
    title: (
      <>
        A little more room
        <br />
        in your day.
      </>
    ),
    text: "Find focus time around meetings, remember a deadline, or ask for a morning briefing every weekday. Connected calendars, reminders, and recurring routines are central to the DRER vision: useful help that moves with your life.",
    cta: "Explore the direction",
    href: "#roadmap",
    tone: "line",
  },
  {
    id: "build",
    kicker: "03 / VIBE-BUILD WHAT YOU IMAGINE",
    title: (
      <>
        Your idea.
        <br />A first version.
      </>
    ),
    text: "“DRER, build me a habit tracker.” Describe the app, website, or small tool you have in mind. The goal is to help turn that description into a working first version you can preview, check, and refine together.",
    cta: "Help build what comes next",
    href: "#get-started",
    tone: "soft",
  },
  {
    id: "platforms",
    kicker: "04 / YOUR COMPUTER, YOUR CHOICE",
    title: (
      <>
        Windows. macOS.
        <br />
        Linux. DRER.
      </>
    ),
    text: "An assistant for the computer you already use. Windows, macOS, and Linux are all part of the plan. The Electron foundation includes build targets for each; native permissions, integrations, and platform validation are still in development.",
    cta: "Explore the project",
    href: overlay,
    tone: "line",
  },
];
/* Features, laid out like cursor.com: a 24-column card, 840px media on the
   left (cols 1-16) and a 415px text column on the right (cols 17-24). */
type Feature = {
  id: string;
  kicker: string;
  title: React.ReactNode;
  text: string;
  cta: string;
  href: string;
  /** Real screenshot to use instead of the demo tile. Add these later. */
  image?: string;
  alt?: string;
  tone: "soft" | "line";
};
function DemoImage({ tone, label }: { tone: Feature["tone"]; label: string }) {
  if (label === "COMPANION") return (
    <div className="feature-art feature-art-companion">
      <div className="concept-window"><div className="concept-window-top"><span>DRER · SCREEN CONTEXT</span><span><i /> READY</span></div><div className="concept-screen"><div className="concept-screen-side"><b>the open web</b><i /><i /><i /><i /></div><div className="concept-screen-page"><span>ARTICLE · 6 MIN READ</span><b>A calmer way to<br />work with your day</b><i /><i /><i /><i /></div></div><div className="concept-chat"><span className="concept-avatar"><DrerMark /></span><div><b>What should I know from this?</b><p>Pull out the main ideas and give me a short summary.</p></div><ArrowUpRight size={14} /></div></div>
      <span className="feature-art-caption">SCREEN CONTEXT · PRODUCT CONCEPT</span>
    </div>
  );
  if (label === "CALENDAR") return (
    <div className="feature-art feature-art-calendar">
      <div className="concept-calendar"><div className="concept-calendar-head"><div><span>YOUR WEEK</span><b>Make space for what matters.</b></div><CalendarDays size={17} /></div><div className="concept-days"><span />{["MON", "TUE", "WED", "THU", "FRI"].map((x, i) => <div key={x}><b>{x}</b><small>{12+i}</small></div>)}</div><div className="concept-timegrid"><span>9 AM</span><i /><i /><i /><span>11 AM</span><i /><i /><i /><span>1 PM</span><i /><i /><i /><span>3 PM</span><i /><i /><i /><div className="concept-event event-meeting">Team sync <small>10:00 · Calendar</small></div><div className="concept-event event-focus">Focus time <small>Suggested · Review first</small></div><div className="concept-event event-reminder">Send the proposal <small>Reminder · Your choice</small></div></div><div className="concept-calendar-note"><ShieldCheck size={14} /> Suggested changes stay yours to review.</div></div>
      <span className="feature-art-caption">CALENDAR + REMINDERS · CONCEPT</span>
    </div>
  );
  if (label === "BUILD") return (
    <div className="feature-art feature-art-build"><BuildVisual /><span className="feature-art-caption">DESCRIBE → PREVIEW → REFINE · CONCEPT</span></div>
  );
  if (label === "PLATFORMS") return (
    <div className="feature-art feature-art-platforms"><PlatformVisual /><span className="feature-art-caption">CROSS-PLATFORM DIRECTION · VALIDATION IN PROGRESS</span></div>
  );
  return (
    <div
      className={`relative flex h-full min-h-[320px] items-center justify-center overflow-hidden rounded-[4px] p-[clamp(20px,5vw,64px)] pb-[clamp(36px,6vw,72px)] ${tone === "soft" ? "bg-accent-soft" : "bg-line"}`}
    >
      <div className="w-full max-w-[560px] rounded-xl border border-line bg-panel shadow-[0_24px_60px_#0006]">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </div>
        <div className="space-y-3 p-5">
          <div className="h-3 w-2/5 rounded-sm bg-accent" />
          <div className="h-3 w-full rounded-sm bg-line" />
          <div className="h-3 w-5/6 rounded-sm bg-line" />
          <div className="h-3 w-3/5 rounded-sm bg-line" />
          <div className="mt-5 h-16 rounded-md bg-line" />
        </div>
      </div>
      <span className="absolute bottom-4 left-5 font-display text-[10px] tracking-[1px] text-black/60">
        DEMO IMAGE · {label}
      </span>
    </div>
  );
}
function FeatureCard({ feature: f }: { feature: Feature }) {
  const type =
    "font-body text-[16px] leading-6 tracking-[0.08px] text-pretty md:text-[22px] md:leading-[28.6px] md:tracking-[-0.11px]";
  return (
    <article
      id={f.id}
      className="grid grid-cols-1 rounded-[4px] bg-panel p-[17.5px] lg:grid-cols-24 lg:gap-x-[10px]"
    >
      <div className="col-span-full row-start-1 self-center px-[2.5px] py-8 lg:col-span-8 lg:col-start-17 lg:pr-[2.5px] lg:pl-[30px]">
        <span className="mb-4 block font-display text-[11px] tracking-[1px] text-muted">
          {f.kicker}
        </span>
        <h2 className={`${type} font-normal text-text`}>{f.title}</h2>
        <ScrollType className={`${type} text-muted`} text={f.text} />
        <a
          className="mt-[15px] inline-flex items-center gap-1.5 font-body text-[16px] leading-6 text-accent hover:underline"
          href={f.href}
        >
          {f.cta} <Arrow />
        </a>
      </div>
      <div className="col-span-full row-start-2 mt-7 min-h-[320px] lg:col-span-16 lg:col-start-1 lg:row-start-1 lg:mt-0">
        {f.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={f.image}
            alt={f.alt ?? ""}
            className="h-full w-full rounded-[4px] object-cover"
          />
        ) : (
          <DemoImage tone={f.tone} label={f.id.toUpperCase()} />
        )}
      </div>
    </article>
  );
}
function Walkthrough() {
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <>
      <button
        ref={trigger}
        className="walkthrough-card"
        onClick={() => setOpen(true)}
      >
        <div>
          <span className="tiny-label">A SHORT WALKTHROUGH</span>
          <h3>
            From a question to
            <br />a clear next step.
          </h3>
          <p>Ask. Plan. Automate. Build.</p>
          <span className="watch-label">
            <Play size={14} fill="currentColor" /> Watch the demo
          </span>
        </div>
        <div className="play-art">
          <Play fill="currentColor" size={34} />
          <span />
          <span />
        </div>
      </button>
      {open && (
        <div
          className="modal-backdrop video-backdrop"
          onClick={() => {
            setOpen(false);
            trigger.current?.focus();
          }}
        >
          <section
            className="video-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="DRER illustrative walkthrough"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                const elements =
                  e.currentTarget.querySelectorAll<HTMLElement>("button,video");
                const first = elements[0],
                  last = elements[elements.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                  e.preventDefault();
                  last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                  e.preventDefault();
                  first.focus();
                }
              }
            }}
          >
            <button
              autoFocus
              className="video-close icon-button"
              aria-label="Close walkthrough"
              onClick={() => {
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              <X />
            </button>
            <video
              tabIndex={0}
              ref={videoRef}
              src="/media/drer-walkthrough.webm"
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
            <p>
              DRER product concept · voice and desktop actions are on the
              roadmap.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <main id="main">
        <section className="hero agent-hero section-container">
          <div className="hero-main">
            <span className="agent-hero-eyebrow"><span /> AN OPEN-SOURCE DESKTOP AGENT</span>
            <AnimatedTitle />
            <p className="hero-description">
              Tell DRER what you want done. It’s being built to understand your
              screen, work across your computer and connected tools, and turn
              everyday requests into clear next steps. You stay in control of
              what happens.
            </p>
            <div className="hero-actions">
              <a href={repo} className="button button-orange">
                <Github size={18} /> Explore the project <ArrowDown size={15} />
              </a>
              <a href="#intelligence" className="button button-outline">
                See what we’re building <Arrow />
              </a>
            </div>
            <div className="platform-strip">
              <span className="development-dot" /> OPEN SOURCE IN DEVELOPMENT{" "}
              <span className="strip-divider" /> Built for Windows <span>·</span> macOS{" "}
              <span>·</span> Linux
            </div>
          </div>
        </section>
        <section className="section-container agent-hero-visual" aria-label="DRER agent workspace preview"><AgentWorkspace /></section>
        <section className="agent-manifesto section-container"><span className="agent-hero-eyebrow"><span /> FROM INTENT TO ACTION</span><p>One request can touch your screen, your apps, and the tools you already use. DRER is being built to bring that work into one assistant, with clear steps and your say at every turn.</p><a href="#intelligence">Explore the direction <Arrow /></a></section>
        <section
          className="features"
          id="intelligence"
          aria-label="Explore DRER features"
        >
          <FeatureIntroduction />
          <div className="feature-stack mx-auto flex w-[calc(100%-140px)] max-w-[1300px] flex-col gap-[90px] max-lg:w-[calc(100%-40px)] max-lg:gap-12">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
          <p className="feature-development-note section-container">
            Product concepts · voice, connected tools, automations, and
            software-building are planned. The current prototype provides screen
            capture and AI explanations.
          </p>
        </section>
        <section className="principles section-container reveal" id="roadmap">
          <h2>Built around the way you work</h2>
          <div className="principle-grid">
            <article>
              <Code2 />
              <h3>Open source, from day one</h3>
              <p>
                Inspect the code, understand how context moves, and help shape
                the agent. This is a project you can build with, not just a
                product you can use.
              </p>
              <a href={repo}>
                Explore the repository <Arrow />
              </a>
            </article>
            <article>
              <ShieldCheck />
              <h3>You stay in the loop</h3>
              <p>
                The design goal is visible plans, interruptible work, and
                confirmation before consequential actions. Agency for your
                assistant should come with control for you.
              </p>
              <a href="#faq">
                Read the common questions <Arrow />
              </a>
            </article>
            <article>
              <Mic />
              <h3>A conversation, with context</h3>
              <p>
                Call DRER by name, type a request, or bring in screen context.
                Calendars, reminders, recurring routines, and building software
                all belong in the same conversation.
              </p>
              <a href="#roadmap">
                Follow the direction <Arrow />
              </a>
            </article>
          </div>
        </section>
        <section className="journey section-container reveal" id="auraos">
          <h2>
            One vision.
            <br />
            Two ways to build toward it.
          </h2>
          <div className="journey-grid">
            {[
              {
                n: "01",
                label: "THE STARTING POINT",
                title: "A screen-aware companion",
                text: "An Electron prototype that captures a screen on request and returns an AI explanation.",
                href: overlay,
              },
              {
                n: "02",
                label: "WHAT WE ARE BUILDING",
                title: "DRER, the desktop agent",
                text: "Wake-word activation, connected calendars, reminders, recurring routines, and vibe-building. For Windows, macOS, and Linux.",
                href: "#roadmap",
              },
              {
                n: "03",
                label: "THE LONG-TERM VISION",
                title: "AuraOS, the agentic OS",
                text: "A separate research kernel exploring what it means to put AI inside the operating system.",
                href: kernelDocs,
              },
            ].map((x) => (
              <a className="journey-card" href={x.href} key={x.n}>
                <span className="journey-number">
                  {x.n}
                  <Arrow />
                </span>
                <span className="tiny-label">{x.label}</span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </a>
            ))}
          </div>
        </section>
        <section className="guides section-container reveal" id="get-started">
          <h2>Start exploring. Start building.</h2>
          <div className="guide-grid">
            <Walkthrough />
            <a className="guide-card" href={overlay}>
              <div>
                <span className="tiny-label">[ DESKTOP PROTOTYPE ]</span>
                <h3>Try the starting point</h3>
                <p>Screen capture, context, and a floating overlay.</p>
              </div>
              <div className="guide-icon">
                <Monitor size={29} />
              </div>
              <Arrow />
            </a>
            <a className="guide-card" href={repo}>
              <div>
                <span className="tiny-label">[ OPEN SOURCE ]</span>
                <h3>Build what comes next</h3>
                <p>Explore the source and contribute.</p>
              </div>
              <div className="guide-icon warm">
                <DrerMark />
              </div>
              <Arrow />
            </a>
          </div>
        </section>
        <FAQ />
        <section className="final-cta section-container reveal">
          <div className="cta-orbit orbit-one" />
          <div className="cta-orbit orbit-two" />
          <h2>
            A word. An idea.
            <br />A place to begin.
          </h2>
          <p>Help build an assistant for the things you want to do.</p>
          <div className="hero-actions">
            <a href={overlay} className="button button-white">
              <Monitor size={17} /> Explore the prototype <Arrow />
            </a>
            <a href={repo} className="button button-white">
              <Github size={17} /> Contribute <Arrow />
            </a>
            <CopyCommand compact />
          </div>
          <div className="cta-mark">
            <DrerMark />
          </div>
        </section>
      </main>
    </>
  );
}
