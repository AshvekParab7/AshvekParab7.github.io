import React, { useState, useEffect, useRef } from "react";
import {
  Trophy,
  Rocket,
  Medal,
  GraduationCap,
  Play,
  FileText,
  Copy,
  ChevronRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Share2,
  Check,
  Code2,
  Layers,
  BrainCircuit,
  Cpu,
  Terminal,
  MapPin,
} from "lucide-react";
import { projectsData } from "./data/projects.js";

const RESUME = import.meta.env.BASE_URL + "Ashvek_Parab_Resume.pdf";
const MAIL = "Ashvekparab2006@gmail.com";
const GH = "https://github.com/AshvekParab7";
const LI = "https://www.linkedin.com/in/ashvek-parab";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-lg border-2 px-4 py-2 text-sm font-display font-bold neo-press cursor-pointer select-none";
const btnPrimary = `${btnBase} bg-accent border-accent text-canvas neo-press-primary`;
const btnSecondary = `${btnBase} bg-card border-stroke text-inktext neo-press-sm hover:border-secondary`;

const Ext = ({ href, label, children, className }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className={className}
  >
    {children}
  </a>
);

const SectionHeader = ({ eyebrow, title }) => (
  <div className="mb-6">
    <span className="inline-block rounded-lg border-2 border-secondary bg-secondary-tint px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-secondary-text shadow-neo-xs mb-2.5">
      {eyebrow}
    </span>
    <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-inktext">
      {title}
    </h2>
  </div>
);

const PROOF_CARDS = [
  {
    Icon: Trophy,
    title: "IBM SkillsBuild AI Hackathon",
    desc: "National Finalist and 2nd Place Regional",
    topAccent: "border-t-accent",
    iconStyle: "bg-accent border-accent text-canvas",
  },
  {
    Icon: Rocket,
    title: "NASA Space Apps Challenge",
    desc: "Global Nominee",
    topAccent: "border-t-secondary",
    iconStyle: "bg-secondary-tint border-secondary text-secondary-text",
  },
  {
    Icon: Medal,
    title: "4× 1st Place Winner",
    desc: "AI, IoT & SIH Hackathons",
    topAccent: "border-t-accent",
    iconStyle: "bg-accent border-accent text-canvas",
  },
  {
    Icon: GraduationCap,
    title: "9.8+ CGPA",
    desc: "B.E. Computer Engineering",
    topAccent: "border-t-secondary",
    iconStyle: "bg-secondary-tint border-secondary text-secondary-text",
  },
];

const HONORS = [
  {
    badge: "National Finalist",
    detail: "Bangalore",
    event: "IBM SkillsBuild AI Hackathon 2026 — UDAAN",
  },
  {
    badge: "2nd Regional",
    detail: "Pune",
    event: "IBM SkillsBuild AI Hackathon 2026 — RISE",
  },
  {
    badge: "Global Nominee",
    detail: "Panaji",
    event: "NASA Space Apps Challenge 2026 — ECHO",
  },
  {
    badge: "2nd Place",
    detail: "College incubation",
    event: "St. Xavier’s Startup Pitch 2026 — SEROS",
  },
  {
    badge: "1st Place",
    detail: "",
    event: "Techyothon ’26 — SEROS",
  },
  {
    badge: "1st Place",
    detail: "24-hour hackathon",
    event: "Hackwarz 2K26 — MindGuard",
  },
  {
    badge: "1st Place",
    detail: "",
    event: "Solo Open Innovation 2026 — FloodVision",
  },
  {
    badge: "1st Place",
    detail: "Hardware Internal Round",
    event: "SIH 2026 — GreenLoop",
  },
  {
    badge: "3rd Place",
    detail: "Software Internal Round",
    event: "SIH 2026 — Sahyog Work",
  },
];

const SKILL_GROUPS = [
  {
    Icon: Code2,
    title: "Languages",
    iconStyle: "bg-accent border-accent text-canvas",
    skills: "Python,C++,TypeScript,JavaScript,SQL,Java,C",
  },
  {
    Icon: Layers,
    title: "Web and mobile frameworks",
    iconStyle: "bg-secondary-tint border-secondary text-secondary-text",
    skills:
      "React,React Native (Expo),Django,Django REST Framework,Node.js,Tailwind CSS,Three.js,Vite",
  },
  {
    Icon: BrainCircuit,
    title: "AI, ML and computer vision",
    iconStyle: "bg-secondary-tint border-secondary text-secondary-text",
    skills:
      "Gemini API,OpenAI API,LangChain,RAG,YOLOv8,OpenCV,scikit-learn,Pandas,NumPy,Ollama",
  },
  {
    Icon: Cpu,
    title: "Cloud, databases and IoT hardware",
    iconStyle: "bg-accent border-accent text-canvas",
    skills:
      "PostgreSQL,Supabase,Firebase,MongoDB,MySQL,Vercel,ESP32,Arduino,Git,GitHub",
  },
];

function App() {
  const find = (s) => projectsData.find((p) => p.slug === s);
  const fromUrl = () => {
    try {
      return (
        find(new URLSearchParams(window.location.search).get("project")) ||
        find(window.location.hash.slice(1))
      );
    } catch (e) {
      return undefined;
    }
  };

  const [slug, setSlug] = useState(() => (fromUrl() || projectsData[0]).slug);
  const [cat, setCat] = useState("All");
  const [toast, setToast] = useState("");
  const timer = useRef();

  const say = (m) => {
    setToast(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2500);
  };

  const toStudio = () =>
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const go = () => {
      const p = fromUrl();
      if (p) {
        setSlug(p.slug);
        setCat("All");
        setTimeout(toStudio, 150);
      }
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  const pick = (s) => {
    setSlug(s);
    try {
      window.history.replaceState(null, "", "?project=" + s + "#studio");
    } catch (e) {}
  };

  const filter = (c) => {
    setCat(c);
    const l = projectsData.filter((p) => c === "All" || p.cats.includes(c));
    if (!l.some((p) => p.slug === slug)) pick(l[0].slug);
  };

  const copy = async (text, msg) => {
    try {
      await navigator.clipboard.writeText(text);
      say(msg);
      return;
    } catch (e) {}
    try {
      const t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      const ok = document.execCommand("copy");
      t.remove();
      if (ok) {
        say(msg);
        return;
      }
    } catch (e) {}
    say("Copy blocked: " + text);
  };

  const resume = (className, children) => (
    <a href={RESUME} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );

  const list = projectsData.filter((p) => cat === "All" || p.cats.includes(cat));
  const p = find(slug) || projectsData[0];
  const jump = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const nav = [
    ["studio", "Demo Studio"],
    ["experience", "Experience"],
    ["achievements", "Achievements"],
    ["skills", "Skills"],
  ];

  const renderSocials = (extraClass = "") => (
    <React.Fragment>
      <Ext
        href={GH}
        label="GitHub"
        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border-2 border-stroke bg-card text-inktext neo-press neo-press-sm hover:border-secondary ${extraClass}`}
      >
        <Github size={17} strokeWidth={2.25} />
      </Ext>
      <Ext
        href={LI}
        label="LinkedIn"
        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border-2 border-stroke bg-card text-inktext neo-press neo-press-sm hover:border-secondary ${extraClass}`}
      >
        <Linkedin size={17} strokeWidth={2.25} />
      </Ext>
    </React.Fragment>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-30 border-b-2 border-navborder bg-canvas/95 backdrop-blur-sm">
        <div className="wrap flex flex-wrap items-center justify-between py-3 gap-x-4 gap-y-2.5">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center rounded-lg border-2 border-accent bg-accent px-3 py-1 font-display text-base font-bold tracking-tight text-canvas neo-press neo-press-primary"
          >
            ASHVEK.
          </button>

          <nav
            aria-label="Primary navigation"
            className="order-3 md:order-none w-full md:w-auto flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 md:pb-0 neo-scroll"
          >
            {nav.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => jump(id)}
                className="whitespace-nowrap rounded-lg border-2 border-transparent px-2.5 py-1 text-sm font-semibold text-muted hover:text-inktext hover:border-stroke hover:bg-card transition-colors"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {renderSocials()}
            {resume(
              `${btnPrimary} px-3.5 py-1.5 text-xs sm:text-sm whitespace-nowrap`,
              <React.Fragment>
                <FileText size={15} strokeWidth={2.25} />
                <span>Resume PDF</span>
              </React.Fragment>
            )}
          </div>
        </div>
      </header>

      <main className="wrap flex-1 w-full">
        {/* Hero + Credibility Proof Bar */}
        <section className="py-10 md:py-16">
          <div className="grid lg:grid-cols-[1.35fr_0.95fr] gap-8 lg:gap-10 items-center">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2.5 rounded-lg border-2 border-secondary bg-secondary-tint px-3.5 py-1.5 shadow-neo-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shrink-0" />
                <span className="font-mono text-xs font-bold text-secondary-text">
                  Open for Software & AI Engineering Internships
                </span>
              </div>

              <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[1.02] text-inktext">
                Ashvek Parab
              </h1>

              <p className="mt-5 max-w-2xl text-lg sm:text-xl md:text-2xl font-semibold text-inktext leading-snug">
                Learning by building
              </p>

              <p className="mt-3 inline-flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm font-medium text-muted">
                <MapPin
                  size={15}
                  strokeWidth={2.25}
                  className="text-secondary-text shrink-0"
                />
                <span>Computer Engineering · Morjim, Goa, India</span>
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" onClick={toStudio} className={btnPrimary}>
                  <Play size={16} strokeWidth={2.5} />
                  <span>Launch Demo Studio</span>
                </button>
                {resume(
                  btnSecondary,
                  <React.Fragment>
                    <FileText size={16} strokeWidth={2.25} />
                    <span>View Resume</span>
                  </React.Fragment>
                )}
                <button
                  type="button"
                  onClick={() => copy(MAIL, "Email copied")}
                  className={btnSecondary}
                >
                  <Copy size={16} strokeWidth={2.25} />
                  <span>Copy Email</span>
                </button>
              </div>
            </div>

            {/* Hero Visual Card */}
            <aside className="rounded-xl border-2 border-stroke bg-card shadow-neo-lg overflow-hidden">
              <div className="bg-deep border-b-2 border-stroke px-4 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-accent" />
                  <span className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="w-3 h-3 rounded-full bg-[#4B5563]" />
                </div>
                <span className="font-mono text-[11px] font-semibold text-muted tracking-wide truncate">
                  SYSTEM_DOSSIER // BUILDER_SPEC
                </span>
              </div>

              <div className="p-5 space-y-3.5">
                <div className="rounded-lg border-2 border-stroke bg-inset p-3.5 shadow-neo-xs">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                    Currently Building
                  </p>
                  <p className="font-display text-base font-bold text-inktext mt-0.5">
                    SEROS (Campus Startup Incubation)
                  </p>
                </div>

                <div className="rounded-lg border-2 border-stroke bg-inset p-3.5 shadow-neo-xs">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-secondary-text">
                    Production Work
                  </p>
                  <p className="font-display text-base font-bold text-inktext mt-0.5">
                    Sheshank Transport Web Catalog
                  </p>
                </div>

                <div className="rounded-lg border-2 border-stroke bg-inset p-3.5 shadow-neo-xs">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted mb-2">
                    Core Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python", "React", "Django", "ESP32", "YOLOv8"].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="rounded-md border-[1.5px] border-stroke bg-card px-2 py-0.5 font-mono text-xs font-bold text-inktext"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* 4-Card Credibility Proof Bar */}
          <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROOF_CARDS.map(({ Icon, title, desc, topAccent, iconStyle }) => (
              <div
                key={title}
                className={`rounded-xl border-2 border-stroke border-t-[3px] ${topAccent} bg-card p-5 shadow-neo-md flex flex-col justify-between`}
              >
                <div
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 ${iconStyle} shadow-neo-xs`}
                >
                  <Icon size={19} strokeWidth={2.3} />
                </div>
                <div className="mt-4">
                  <p className="font-display font-bold text-base text-inktext leading-snug">
                    {title}
                  </p>
                  <p className="text-xs font-medium text-muted mt-1 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Demo Studio */}
        <section id="studio" className="scroll-mt-24 py-8 md:py-10">
          <SectionHeader
            eyebrow="Interactive Architecture & Video Stage"
            title="Demo Studio"
          />

          <div className="rounded-xl border-2 border-stroke bg-card shadow-neo-lg overflow-hidden">
            {/* Browser / Studio Window Bar */}
            <div className="bg-deep border-b-2 border-stroke px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-3 h-3 rounded-full bg-accent" />
                  <span className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="w-3 h-3 rounded-full bg-[#4B5563]" />
                </div>
                <span className="font-mono text-xs font-semibold text-inktext tracking-wide truncate flex items-center gap-2">
                  <Terminal
                    size={14}
                    strokeWidth={2.25}
                    className="text-accent shrink-0"
                  />
                  DEMO_STUDIO // INTERACTIVE_VIEWER
                </span>
              </div>
              <span className="rounded-md border border-secondary bg-secondary-tint px-2.5 py-0.5 font-mono text-[11px] font-bold text-secondary-text shrink-0">
                {list.length} {list.length === 1 ? "PROJECT" : "PROJECTS"}
              </span>
            </div>

            {/* Category Filter Bar */}
            <div className="border-b-2 border-stroke bg-inset/70 px-4 md:px-6 py-3.5 flex flex-wrap items-center gap-2.5">
              {["All", "AI / ML", "Full-Stack", "IoT & Hardware"].map((c) => {
                const active = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => filter(c)}
                    className={`rounded-lg border-2 px-3.5 py-1.5 font-mono text-xs font-bold neo-press ${
                      active
                        ? "bg-accent border-accent text-canvas neo-press-primary"
                        : "bg-card border-stroke text-inktext neo-press-sm hover:border-secondary"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
              <span className="ml-auto font-mono text-xs font-semibold text-muted hidden sm:inline">
                Select a build to inspect
              </span>
            </div>

            {/* Split Workspace: Sidebar + Stage */}
            <div className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-5 md:gap-6 items-start">
              {/* Left Project Selector */}
              <div
                aria-label="Project list"
                className="min-w-0 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2.5 lg:pb-0 -mx-1 px-1 neo-scroll"
              >
                {list.map((q) => {
                  const active = q.slug === slug;
                  return (
                    <button
                      key={q.slug}
                      type="button"
                      aria-current={active ? "true" : undefined}
                      onClick={() => pick(q.slug)}
                      className={`shrink-0 w-60 lg:w-full text-left rounded-xl border-2 px-3.5 py-3 neo-press ${
                        active
                          ? "bg-accent border-accent text-canvas neo-press-primary"
                          : "bg-inset border-stroke text-inktext neo-press-sm hover:border-secondary"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {active ? (
                            <ChevronRight
                              size={16}
                              strokeWidth={2.75}
                              className="shrink-0 text-canvas"
                            />
                          ) : (
                            <span className="w-2.5 h-2.5 rounded-sm border-[1.5px] border-secondary bg-secondary-tint shrink-0" />
                          )}
                          <span
                            className={`font-display font-bold text-sm truncate ${
                              active ? "text-canvas" : "text-inktext"
                            }`}
                          >
                            {q.name}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`block text-xs mt-1 truncate ${
                          active
                            ? "text-canvas/85 font-semibold pl-6"
                            : "text-muted pl-[18px]"
                        }`}
                      >
                        {q.sub}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Stage */}
              <article key={slug} className="fade min-w-0 space-y-5">
                {/* 16:9 Media Frame */}
                <div className="sm:aspect-video rounded-xl border-2 border-stroke bg-deep shadow-neo-md overflow-hidden">
                  {p.videoUrl ? (
                    <video
                      className="w-full h-full bg-deep object-contain"
                      controls
                      playsInline
                      preload="metadata"
                      src={p.videoUrl}
                      poster={p.posterUrl || undefined}
                    />
                  ) : (
                    <div className="studio-stage-grid h-full min-h-[250px] flex flex-col items-center justify-center gap-5 p-6 text-center">
                      <div className="flex flex-wrap justify-center gap-2">
                        {p.cats.map((c) => (
                          <span
                            key={c}
                            className="rounded-md border border-secondary bg-secondary-tint px-2.5 py-0.5 font-mono text-[11px] font-bold text-secondary-text"
                          >
                            {c}
                          </span>
                        ))}
                      </div>

                      <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-inktext">
                        {p.name}
                      </p>

                      {p.flow.length > 0 && (
                        <div className="flex flex-wrap justify-center items-center gap-2">
                          {p.flow.map((f, i) => (
                            <React.Fragment key={f}>
                              {i > 0 && (
                                <ChevronRight
                                  size={16}
                                  strokeWidth={2.75}
                                  className="text-accent shrink-0"
                                />
                              )}
                              <span className="font-mono text-xs font-bold rounded-lg border-2 border-stroke bg-inset px-3 py-1.5 text-inktext shadow-neo-xs">
                                {f}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>
                      )}

                      <p className="text-sm text-muted max-w-md">
                        {p.liveUrl
                          ? "Try the live app or inspect the repository on GitHub."
                          : p.githubUrl
                          ? "Explore the implementation and source code on GitHub."
                          : p.award}
                      </p>
                    </div>
                  )}
                </div>

                {/* Project Header & Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-inktext">
                      {p.name}
                    </h3>
                    <span className="rounded-lg border-2 border-accent bg-accent px-3 py-1 font-mono text-xs font-bold text-canvas shadow-neo-xs">
                      {p.award}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5 md:ml-auto">
                    {p.liveUrl && (
                      <Ext href={p.liveUrl} className={btnPrimary}>
                        <span>Live Demo</span>
                        <ArrowUpRight size={15} strokeWidth={2.5} />
                      </Ext>
                    )}
                    {p.githubUrl && (
                      <Ext href={p.githubUrl} className={btnSecondary}>
                        <Github size={15} strokeWidth={2.25} />
                        <span>GitHub</span>
                        <ArrowUpRight size={14} strokeWidth={2.5} />
                      </Ext>
                    )}
                    <button
                      type="button"
                      className={btnSecondary}
                      onClick={() =>
                        copy(
                          window.location.origin +
                            window.location.pathname +
                            "?project=" +
                            p.slug +
                            "#studio",
                          "Link copied!"
                        )
                      }
                    >
                      <Share2 size={15} strokeWidth={2.25} />
                      <span>Share Project</span>
                    </button>
                  </div>
                </div>

                {/* Engineering Breakdown Sub-Boxes */}
                <div className="space-y-4">
                  {p.overview && (
                    <div className="rounded-xl border-2 border-stroke bg-inset p-4 md:p-5 shadow-neo-sm">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-secondary-text mb-1.5">
                        Overview
                      </p>
                      <p className="text-sm md:text-base text-inktext leading-relaxed max-w-3xl">
                        {p.overview}
                      </p>
                    </div>
                  )}

                  {p.highlights.length > 0 && (
                    <div className="rounded-xl border-2 border-stroke bg-inset p-4 md:p-5 shadow-neo-sm">
                      <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-secondary-text mb-3">
                        Core Engineering Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {p.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-3 text-sm text-muted leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 w-2.5 h-2.5 shrink-0 rounded-[2px] border border-void bg-accent"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {p.stack.length > 0 && (
                    <div className="rounded-xl border-2 border-stroke bg-inset p-4 md:p-5 shadow-neo-sm">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-secondary-text mb-2.5">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {p.stack.map((t, idx) => (
                          <span
                            key={t}
                            className={`rounded-lg border-[1.5px] px-2.5 py-1 font-mono text-xs font-semibold shadow-neo-xs ${
                              idx % 3 === 1
                                ? "bg-secondary-tint border-secondary text-secondary-text"
                                : "bg-card border-stroke text-inktext"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Experience & Achievements (2-Column Grid) */}
        <div className="grid md:grid-cols-2 gap-8 py-12 md:py-14 items-start">
          <section id="experience" className="scroll-mt-24">
            <SectionHeader
              eyebrow="Production & Academics"
              title="Experience"
            />

            <div className="space-y-5">
              {/* Freelance Experience Card */}
              <div className="rounded-xl border-2 border-stroke bg-card shadow-neo-md overflow-hidden">
                <div className="bg-inset border-b-2 border-stroke px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display font-bold text-base text-inktext">
                    Sheshank Transport Business
                  </span>
                  <span className="rounded-md border border-secondary bg-secondary-tint px-2.5 py-0.5 font-mono text-[11px] font-bold text-secondary-text">
                    REMOTE / GOA
                  </span>
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="font-display font-bold text-lg text-inktext">
                    Freelance Full-Stack Developer
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    Built and deployed a production vehicle catalog and customer
                    inquiry platform with React, Tailwind CSS, Supabase and
                    Vercel.
                  </p>
                  <p className="text-sm text-muted leading-relaxed">
                    Developed a secure admin portal for real-time inventory
                    management, replacing manual catalog updates and
                    streamlining client operations.
                  </p>
                </div>
              </div>

              {/* Education Card */}
              <div className="rounded-xl border-2 border-stroke bg-card shadow-neo-md overflow-hidden">
                <div className="bg-inset border-b-2 border-stroke px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display font-bold text-base text-inktext">
                    Education
                  </span>
                  <span className="rounded-md border border-secondary bg-secondary-tint px-2.5 py-0.5 font-mono text-[11px] font-bold text-secondary-text">
                    2024 – 2028
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-inktext">
                    B.E. in Computer Engineering
                  </h3>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed">
                    Agnel Institute of Engineering and Management, Assagao, Goa.
                    2024 to 2028.{" "}
                    <strong className="font-mono text-inktext">
                      CGPA 9.8+ / 10
                    </strong>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="achievements" className="scroll-mt-24">
            <SectionHeader
              eyebrow="Hackathons & Awards"
              title="Honors and hackathons"
            />

            <ol className="space-y-3">
              {HONORS.map(({ badge, detail, event }) => (
                <li
                  key={event + badge}
                  className="rounded-xl border-2 border-stroke bg-card px-4 py-3 shadow-neo-sm flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-inktext leading-snug">
                      {event}
                    </p>
                    {detail && (
                      <p className="font-mono text-xs text-muted mt-0.5">
                        {detail}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-lg border-2 border-accent bg-accent px-2.5 py-1 font-mono text-xs font-bold text-canvas shadow-neo-xs">
                    {badge}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Tech Stack Bento Grid */}
        <section id="skills" className="scroll-mt-24 py-6 pb-16">
          <SectionHeader eyebrow="Tools & Frameworks" title="Tech stack" />

          <div className="grid md:grid-cols-2 gap-5">
            {SKILL_GROUPS.map(({ Icon, title, iconStyle, skills }) => (
              <div
                key={title}
                className="rounded-xl border-2 border-stroke bg-card shadow-neo-md overflow-hidden"
              >
                <div className="bg-inset border-b-2 border-stroke px-5 py-3.5 flex items-center gap-2.5">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border-2 ${iconStyle} shadow-neo-xs`}
                  >
                    <Icon size={17} strokeWidth={2.3} />
                  </span>
                  <h3 className="font-display font-bold text-base md:text-lg text-inktext">
                    {title}
                  </h3>
                </div>
                <div className="p-5 flex flex-wrap gap-2">
                  {skills.split(",").map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border-[1.5px] border-stroke bg-inset px-2.5 py-1 font-mono text-xs font-semibold text-inktext shadow-neo-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Deep Black-Slate Footer Banner */}
      <footer className="w-full border-t-2 border-navborder bg-deep text-inktext">
        <div className="wrap py-14 md:py-16 text-center">
          <span className="inline-block rounded-lg border-2 border-secondary bg-secondary-tint px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-secondary-text shadow-neo-sm mb-4">
            Open for Internships & Collabs
          </span>

          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-[-0.03em] text-inktext max-w-2xl mx-auto">
            Building something ambitious? Let’s talk.
          </h2>

          <p className="mt-4 inline-flex items-center justify-center gap-1.5 font-mono text-sm text-muted">
            <MapPin size={15} strokeWidth={2.25} className="text-accent" />
            <span>Morjim, Goa, India</span>
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
            <button
              type="button"
              onClick={() => copy(MAIL, "Email copied")}
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-accent bg-accent px-5 py-2.5 font-mono text-sm font-bold text-canvas neo-press neo-press-primary max-w-full break-all"
            >
              <Copy size={16} strokeWidth={2.3} className="shrink-0" />
              <span>{MAIL}</span>
            </button>

            <Ext
              href={GH}
              label="GitHub"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 border-stroke bg-card text-inktext neo-press neo-press-sm hover:border-secondary"
            >
              <Github size={18} strokeWidth={2.25} />
            </Ext>

            <Ext
              href={LI}
              label="LinkedIn"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 border-stroke bg-card text-inktext neo-press neo-press-sm hover:border-secondary"
            >
              <Linkedin size={18} strokeWidth={2.25} />
            </Ext>

            {resume(
              "inline-flex items-center justify-center gap-2 rounded-lg border-2 border-stroke bg-card px-4 py-2.5 font-display text-sm font-bold text-inktext neo-press neo-press-sm hover:border-secondary",
              <React.Fragment>
                <FileText size={16} strokeWidth={2.25} />
                <span>Resume PDF</span>
              </React.Fragment>
            )}
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className="fixed inset-x-0 bottom-6 z-40 flex justify-center px-4 pointer-events-none"
      >
        {toast && (
          <div className="fade inline-flex items-center gap-2 rounded-lg border-2 border-accent bg-accent px-4 py-2 font-mono text-xs font-bold text-canvas shadow-neo-md">
            <Check size={15} strokeWidth={2.75} />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
