import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Github,
  MapPin,
  FileText,
  ExternalLink,
  GraduationCap,
  Award,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { CursorBuddy } from "@/components/cursor-buddy";
import { Hero3D } from "@/components/hero-3d";
import { Reveal } from "@/components/reveal";
import { ReflexGame, SnakeGame, TargetGame } from "@/components/games";
import { ParallaxBackground } from "@/components/parallax-bg";
import { GmailIcon, LinkedInIcon, GitHubIcon } from "@/components/brand-icons";
import portraitAsset from "@/assets/sanjay.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sanjay C M — 3rd year Engineering Student · ML & Data Systems" },
      {
        name: "description",
        content:
          "Sanjay C M — ECE student at RVCE building toward SDE, Data Analyst, and MLOps roles. Applied ML, full-stack, and data systems.",
      },
    ],
  }),
  component: Portfolio,
});

const RESUME_URL = "https://drive.google.com/file/d/1Up-1UpaziSv74VMTml8rJzJsIm9l2KW2/view?usp=sharing";

const EDUCATION = [
  {
    school: "RV College of Engineering",
    degree: "BE, Electronics and Telecommunication",
    detail: "CGPA 8.59",
    when: "Aug 2023 — Present",
    where: "Bengaluru, India",
  },
  {
    school: "Government PU College",
    degree: "Class XII",
    detail: "89%",
    when: "July 2022",
    where: "Sagar, India",
  },
  {
    school: "St. Joseph's High School",
    degree: "Class X",
    detail: "96.8%",
    when: "Aug 2020",
    where: "Sagar, India",
  },
];

const CERTIFICATES = [
  {
    name: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI",
    date: "Dec 2025",
    url: "https://drive.google.com/file/d/1hR2Ugniw5JXmCBHIHxauIGqjQskIwBWh/view",
  },
  {
    name: "Advanced Learning Algorithms",
    issuer: "DeepLearning.AI",
    date: "Jan 2026",
    url: "https://drive.google.com/file/d/1JJL-q3qxDZ0Kj0FfeuCPzIp1r9--gEX8/view",
  },
  {
    name: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "DeepLearning.AI",
    date: "Mar 2026",
    url: "https://drive.google.com/file/d/1T4f5ofqFumkupjoUALiILPOHaqRRvk8c/view",
  },
];

const SKILL_GROUPS = [
  { title: "Languages", items: ["Python", "Java", "SQL"] },
  { title: "Web & Backend", items: ["React", "REST APIs", "Flask", "HTML", "CSS", "Git"] },
  { title: "AI / ML & Tools", items: ["PyTorch", "TensorFlow", "Scikit-learn", "Pandas", "NumPy"] },
  { title: "Data Science", items: ["Matplotlib", "Seaborn", "Jupyter", "PostgreSQL", "SQLite"] },
  {
    title: "Core CS",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

const PROJECTS = [
  {
    title: "Automated Speech Recognition for Dysarthria",
    desc: "Built a 16,000-sample synthetic dysarthric speech dataset with XTTS-v2 and noise augmentation, then fine-tuned Whisper-Base via LoRA — halving WER from 32.15% to 16.1% on TORGO with LLM semantic correction.",
    stack: ["Python", "PyTorch", "Whisper", "LoRA", "XTTS-v2", "LLM"],
    repo: "https://www.kaggle.com/code/iamsus/finetune-testing-final",
    repoLabel: "Kaggle",
    live: "https://dysarthic-speech.vercel.app/",
  },
  {
    title: "ML-Based Beamforming Optimization using CSI",
    desc: "CNN-based system predicting optimal beam index directly from CSI data, with separate models per base station hitting 95%+ top-1 accuracy, plus a Flask interface comparing beam selection across stations.",
    stack: ["Python", "CNN", "DeepMIMO", "Flask"],
    repo: "https://github.com/sanjayishigh/ML-Based-Beamforming-Prediction",
    repoLabel: "GitHub",
    live: "https://ml-based-beamforming-prediction.vercel.app/",
  },
  {
    title: "Power Grid Anomaly Detection & Attack Prediction",
    desc: "Random Forest and Isolation Forest for physical anomaly detection on grid sensor data, an LSTM for cyber attack detection on network traffic, plus a dashboard visualizing anomaly alerts and prediction scores.",
    stack: ["Python", "Random Forest", "Isolation Forest", "LSTM", "Flask"],
    repo: "https://github.com/sanjayishigh/PowerGrid-Anomaly-Detection-and-Prediction",
    repoLabel: "GitHub",
    live: "https://power-grid-anomaly-detection-sanjay.vercel.app/",
  },
  {
    title: "Predictive Process Management & Scheduler",
    desc: "Synthetic CPU/IO/mixed workload dataset feeding an LSTM that predicts remaining CPU burst time, integrated into a PPO-based RL scheduler that outperformed FCFS, Round Robin, and SJF.",
    stack: ["Python", "Flask", "JavaScript", "Machine Learning"],
    repo: "https://github.com/sanjayishigh/Predictive-Process-Management-Scheduling-Visualizer",
    repoLabel: "GitHub",
    live: "https://predictive-process-management.vercel.app/",
  },
  {
    title: "DevDrafts",
    desc: "A modern web application built for developers to organize and manage their project drafts. Features a sleek UI built with React, Tailwind CSS, Shadcn UI, and a Supabase backend.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Shadcn UI", "Supabase"],
    repo: "https://github.com/sanjayishigh/devdrafts",
    repoLabel: "GitHub",
    live: "https://devdrafts.vercel.app",
  },
  {
    title: "Webcam Video Filter & AI Upscaler",
    desc: "A real-time webcam filtering application leveraging Python, Flask, and OpenCV. Includes an AI-powered super-resolution toggle for enhancing video stream quality on the fly.",
    stack: ["Python", "Flask", "OpenCV", "Deep Learning"],
    repo: "https://github.com/sanjayishigh/webcam-video-filter",
    repoLabel: "GitHub",
  },
  {
    title: "PCB Fault Detection",
    desc: "A frontend interface for visualizing and analyzing Printed Circuit Board (PCB) faults. Built with React and Vite to provide a responsive and efficient inspection dashboard.",
    stack: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    repo: "https://github.com/sanjayishigh/pcb-fault-detection",
    repoLabel: "GitHub",
    live: "https://www.kaggle.com/datasets/iamsus/pcb-fault-detection",
    liveLabel: "Kaggle Dataset",
  },
];

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-sm font-semibold text-foreground/85 transition-colors hover:text-foreground"
    >
      {children}
    </a>
  );
}

function GlassButton({
  children,
  href,
  variant = "default",
  ...rest
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "default" | "primary";
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls =
    variant === "primary"
      ? "liquid glass text-foreground"
      : "glass";
  const style =
    variant === "primary"
      ? { background: "linear-gradient(135deg, #F59E0B, #FBBF24)", color: "#1f1300" }
      : undefined;
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      style={style}
      className={`hover-lift group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ${cls}`}
      {...rest}
    >
      {children}
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-2">
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      {sub && <p className="max-w-2xl text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Portfolio() {
  return (
    <ThemeProvider>
      <PortfolioInner />
    </ThemeProvider>
  );
}

function PortfolioInner() {
  return (
    <div className="relative min-h-screen">
      <ParallaxBackground />

      <CursorBuddy />

      {/* Nav */}
      <header className="sticky top-0 z-50 px-4 pt-4">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-5 py-3">
          <a href="#hero" className="font-display text-lg font-bold tracking-tight">
            Sanjay<span className="text-gradient">.</span>
          </a>
          <div className="hidden gap-6 md:flex">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#arcade">Arcade</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>
          <ThemeToggle />
        </nav>
      </header>

      {/* Hero */}
      <section id="hero" className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:pt-20">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass no-specular inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground"
            >
              <MapPin className="h-3.5 w-3.5" /> Bengaluru, India
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display text-4xl font-bold leading-[1.05] sm:text-6xl"
            >
              Sanjay C M

              <br />
              <span className="text-[#FFC107] dark:text-gradient pt-2 inline-block">Engineering Student</span>
              <br />
              <span className="text-foreground/80"></span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="max-w-xl text-lg text-muted-foreground"
            >
              Skilled in data analytics and machine learning.
              Built multiple machine learning and full-stack projects.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-wrap gap-3"
            >
              <GlassButton href="#projects" variant="primary">
                View Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </GlassButton>
              <GlassButton href={RESUME_URL}>
                <FileText className="h-4 w-4" /> Resume
              </GlassButton>
              <GlassButton href="#contact">
                <Mail className="h-4 w-4" /> Contact
              </GlassButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex min-h-[360px] w-full items-center justify-center lg:min-h-[480px]"
          >
            {/* 3D code scene as a subtle animated backdrop */}
            <div className="absolute inset-0 opacity-90">
              <Hero3D />
            </div>

            {/* Large glass-framed portrait filling the empty space */}
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -12 }}
              animate={{ opacity: 1, y: 0, rotate: -5 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none relative z-10"
            >
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-5, -3, -5] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="glass hover-lift pointer-events-auto relative flex flex-col items-center gap-3 rounded-[28px] p-4 pb-5 shadow-2xl"
                style={{ width: 300 }}
              >
                {/* Amber tape accent */}
                <span
                  aria-hidden
                  className="absolute -top-2 left-1/2 h-3.5 w-20 -translate-x-1/2 rotate-[-2deg] rounded-[3px]"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(245,158,11,0.55), rgba(251,191,36,0.45))",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                  }}
                />
                <div className="relative h-64 w-64 overflow-hidden rounded-[22px]">
                  <img
                    src={portraitAsset}
                    alt="Portrait of Sanjay C M"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {/* Inner glossy edge */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[22px]"
                    style={{
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -24px 40px rgba(0,0,0,0.25)",
                    }}
                  />
                </div>
                <div className="flex w-full items-center justify-between px-2">
                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-foreground/85">
                    SANJAY · CM
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: "var(--accent-amber)" }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <SectionHeading eyebrow="About" title="The short version" />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass-strong p-6 sm:p-8">
            <p className="text-lg leading-relaxed text-foreground/90">
              I'm an Electronics and Telecommunication Engineering student at RV College of Engineering,
              Bengaluru, with a strong interest in machine learning, data analytics, and full-stack development.
              I've built multiple machine learning and full-stack projects, including speech model fine-tuning, power grid anomaly detection systems, and the web applications and dashboards that support them. I'm seeking opportunities in Software Engineering, Data Analytics, and MLOps.

            </p>
          </div>
        </Reveal>

        {/* Education */}
        <div className="mt-12">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold">
              <GraduationCap className="h-6 w-6 text-gradient" /> Education
            </h3>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {EDUCATION.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.08}>
                <div className="glass hover-lift h-full p-5">
                  <div className="text-xs uppercase tracking-wider text-amber">{e.when}</div>
                  <h4 className="mt-2 font-display text-lg font-bold">{e.school}</h4>
                  <p className="text-sm text-muted-foreground">{e.degree}</p>
                  <p className="mt-2 text-sm font-semibold">{e.detail}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{e.where}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div className="mt-12">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold">
              <Award className="h-6 w-6 text-gradient" /> Certificates
            </h3>
          </Reveal>
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
          >
            {CERTIFICATES.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.06}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass hover-lift group flex h-full flex-col gap-2 p-5"
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{c.issuer}</span>
                    <span>{c.date}</span>
                  </div>
                  <h4 className="font-display text-base font-semibold leading-snug">{c.name}</h4>
                  <span className="mt-auto inline-flex items-center gap-1 text-xs text-amber">
                    View certificate <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Toolbox"
            title="Skills"
            sub="A working set, not a buzzword list — these are the tools I actually reach for."
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06}>
              <div className="glass hover-lift h-full p-5">
                <h4 className="font-display text-lg font-bold">{g.title}</h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      data-cursor="hover"
                      className="rounded-full border border-glass-border bg-glass px-3 py-1 text-xs transition-[transform,border-color,box-shadow] duration-300 ease-out hover:scale-105 hover:border-[color:var(--accent-amber)] hover:shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <SectionHeading eyebrow="Work" title="Projects" sub="Shipped systems, real benchmarks." />
        </Reveal>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="glass hover-lift flex h-full flex-col gap-4 p-6">
                <h3 className="font-display text-xl font-bold leading-tight">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-glass-border bg-glass px-2 py-0.5 text-[11px]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className={`mt-auto grid gap-2 pt-2 ${p.live ? "grid-cols-2" : "grid-cols-1"}`}>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="glass hover-lift inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                  >
                    <Github className="h-3.5 w-3.5" /> {p.repoLabel}
                  </a>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="glass hover-lift inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> {"liveLabel" in p ? (p as any).liveLabel : "Live Demo"}
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Arcade */}
      <Arcade />

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <SectionHeading eyebrow="Say hi" title="Let's talk" />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass-strong grid gap-4 p-6 sm:grid-cols-3 sm:p-8">
            <a
              href="mailto:thenerdysanjay@gmail.com"
              className="glass hover-lift group flex items-center gap-4 p-4"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/10">
                <GmailIcon className="h-7 w-7" />
              </span>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="truncate text-sm font-medium">thenerdysanjay@gmail.com</div>
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/sanjay-cm"
              target="_blank"
              rel="noreferrer"
              className="glass hover-lift group flex items-center gap-4 p-4"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/10">
                <LinkedInIcon className="h-7 w-7" />
              </span>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">LinkedIn</div>
                <div className="truncate text-sm font-medium">linkedin.com/in/sanjay-cm</div>
              </div>
            </a>
            <a
              href="https://github.com/sanjayishigh"
              target="_blank"
              rel="noreferrer"
              className="glass hover-lift group flex items-center gap-4 p-4"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/10">
                <GitHubIcon className="h-7 w-7" />
              </span>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">GitHub</div>
                <div className="truncate text-sm font-medium">github.com/sanjayishigh</div>
              </div>
            </a>
          </div>
        </Reveal>
      </section>

      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Sanjay C M · 99% caffeine. 1% Stack Overflow.
.
      </footer>
    </div>
  );
}

const GAMES = [
  { id: "reflex", label: "Reflex Test", Component: ReflexGame, instructions: "Wait for green, then click as fast as you can.", scoreLabel: "Time", scoreUnit: "ms", lowerIsBetter: true },
  { id: "target", label: "Target Hunt", Component: TargetGame, instructions: "Click the glowing target. Don't miss.", scoreLabel: "Hits", scoreUnit: "", lowerIsBetter: false },
  { id: "snake", label: "Snake", Component: SnakeGame, instructions: "Arrow keys to move. Eat food. Don't crash.", scoreLabel: "Score", scoreUnit: "", lowerIsBetter: false },
] as const;

type GameStats = {
  highScore: number;
  lastScore: number;
  plays: number;
};

type ArcadeStats = Record<(typeof GAMES)[number]["id"], GameStats>;

function defaultStats(): ArcadeStats {
  return {
    reflex: { highScore: 0, lastScore: 0, plays: 0 },
    target: { highScore: 0, lastScore: 0, plays: 0 },
    snake: { highScore: 0, lastScore: 0, plays: 0 },
  };
}

function Arcade() {
  const [active, setActive] = useState<(typeof GAMES)[number]["id"]>("reflex");
  const [stats, setStats] = useState<ArcadeStats>(defaultStats);
  const Current = GAMES.find((g) => g.id === active)!.Component;

  const reportScore = (gameId: keyof ArcadeStats, score: number) => {
    const game = GAMES.find((g) => g.id === gameId)!;
    setStats((prev) => {
      const prevStats = prev[gameId];
      const nextHighScore = game.lowerIsBetter
        ? prevStats.highScore === 0 ? score : Math.min(prevStats.highScore, score)
        : Math.max(prevStats.highScore, score);
      const next = {
        ...prev, [gameId]: {
          lastScore: score,
          highScore: nextHighScore,
          plays: prevStats.plays + 1,
        }
      };
      try {
        localStorage.setItem("sanjay-arcade-stats", JSON.stringify(next));
      } catch { }
      return next;
    });
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sanjay-arcade-stats");
      if (saved) setStats({ ...defaultStats(), ...JSON.parse(saved) });
    } catch { }
  }, []);

  const activeGame = GAMES.find((g) => g.id === active)!;

  return (
    <section id="arcade" className="mx-auto max-w-6xl px-4 py-16">
      <Reveal>
        <SectionHeading
          eyebrow="Bored? Take a break."
          title="Mini arcade"
          sub="Three tiny games. No reading required."
        />
      </Reveal>
      <Reveal delay={0.1}>
        <div className="glass-strong overflow-hidden p-5 sm:p-6">
          {/* Tab switcher */}
          <div className="mb-5 flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-gradient" />
            <div className="flex flex-wrap gap-2">
              {GAMES.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setActive(g.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-[transform,color,background-color,box-shadow] duration-300 ease-out ${active === g.id
                    ? "text-[#1f1300]"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                  style={
                    active === g.id
                      ? { background: "linear-gradient(135deg, #F59E0B, #FBBF24)" }
                      : undefined
                  }
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Game area with left sidebar */}
          <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
            {/* Left column: stats & instructions */}
            <aside className="glass flex flex-col gap-4 p-4 sm:p-5">
              <div>
                <h3 className="font-display text-lg font-bold">{activeGame.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{activeGame.instructions}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                <div className="glass rounded-xl p-3">
                  <div className="text-xs text-muted-foreground">Best {activeGame.scoreLabel}</div>
                  <div className="font-display text-2xl font-bold text-gradient">
                    {stats[active].highScore}
                    {activeGame.scoreUnit && <span className="ml-1 text-sm font-medium text-muted-foreground">{activeGame.scoreUnit}</span>}
                  </div>
                </div>
                <div className="glass rounded-xl p-3">
                  <div className="text-xs text-muted-foreground">Last {activeGame.scoreLabel}</div>
                  <div className="font-display text-2xl font-bold">
                    {stats[active].lastScore}
                    {activeGame.scoreUnit && <span className="ml-1 text-sm font-medium text-muted-foreground">{activeGame.scoreUnit}</span>}
                  </div>
                </div>
                <div className="glass rounded-xl p-3">
                  <div className="text-xs text-muted-foreground">Plays</div>
                  <div className="font-display text-2xl font-bold">{stats[active].plays}</div>
                </div>
              </div>
            </aside>

            {/* Game canvas */}
            <div className="glass flex items-center justify-center overflow-hidden p-4 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="flex w-full justify-center"
                >
                  <Current onScoreReport={(score) => reportScore(active, score)} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}


