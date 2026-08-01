import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroPortrait from "@/assets/hero-portrait.png";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const ROLES = ["Full Stack Developer", "Frontend Developer", "UI/UX Enthusiast", "Problem Solver"];

const SKILLS = [
  { name: "HTML5", icon: "◧", level: 95 },
  { name: "CSS3", icon: "◨", level: 92 },
  { name: "JavaScript", icon: "◈", level: 90 },
  { name: "Python", icon: "◊", level: 85 },
  { name: "Java", icon: "◉", level: 78 },
  { name: "SQL", icon: "◎", level: 80 },
  { name: "Git", icon: "◐", level: 88 },
  { name: "GitHub", icon: "◑", level: 90 },
];

const PROJECTS = [
  { title: "Cyber Portfolio", desc: "This very site — glassmorphism, neon UI, particles.", tech: ["HTML", "CSS", "JS"], demo: "#", repo: "#" },
  { title: "Expense Tracker", desc: "Track budgets with charts & local storage sync.", tech: ["React", "Chart.js"], demo: "#", repo: "#" },
  { title: "Neon Calculator", desc: "Animated calculator with keyboard input.", tech: ["JS", "CSS"], demo: "#", repo: "#" },
  { title: "Landing Page", desc: "Product landing with scroll animations.", tech: ["HTML", "GSAP"], demo: "#", repo: "#" },
  { title: "Bus Ticketing System", desc: "Full-stack booking flow with SQL backend.", tech: ["Java", "SQL"], demo: "#", repo: "#" },
  { title: "AI Assistant Bot", desc: "Chatbot with typing effect and command parsing.", tech: ["JS", "API"], demo: "#", repo: "#" },
];

const TIMELINE = [
  { year: "2022", title: "Started Learning", desc: "Dove into HTML, CSS, JavaScript fundamentals." },
  { year: "2023", title: "Backend & Databases", desc: "Explored Python, Java, SQL and system design." },
  { year: "2024", title: "Internship", desc: "Shipped production features on a real product team." },
  { year: "2025", title: "Building Projects", desc: "Portfolio, tracker, ticketing system, AI tools." },
  { year: "2026", title: "Future", desc: "AI/ML research, open source, startup mission." },
];

function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [accessGranted, setAccessGranted] = useState(false);

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += Math.floor(Math.random() * 12) + 3;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setProgress(100);
        setTimeout(() => setAccessGranted(true), 350);
        setTimeout(() => setLoading(false), 1400);
      } else {
        setProgress(p);
      }
    }, 140);
    return () => clearInterval(iv);
  }, []);

  if (loading) return <Loader progress={progress} accessGranted={accessGranted} />;

  return (
    <div className="relative min-h-screen scanline">
      <div className="aurora-bg" />
      <Particles />
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <GitHubSection />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}

function Loader({ progress, accessGranted }: { progress: number; accessGranted: boolean }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      <div className="aurora-bg" />
      <div className="relative z-10 w-[min(90vw,520px)] text-center font-mono">
        {!accessGranted ? (
          <>
            <div className="mb-6 text-xs uppercase tracking-[0.5em] text-primary">System Initializing</div>
            <div className="mb-3 text-5xl font-bold gradient-text tabular-nums">{progress}%</div>
            <div className="h-2 w-full overflow-hidden rounded-full border border-primary/30 bg-background/50">
              <div
                className="h-full rounded-full transition-all duration-150"
                style={{ width: `${progress}%`, background: "var(--gradient-neon)", boxShadow: "var(--shadow-neon)" }}
              />
            </div>
            <div className="mt-6 space-y-1 text-left text-xs text-muted-foreground">
              <div>&gt; booting neural core...</div>
              {progress > 30 && <div>&gt; loading modules...</div>}
              {progress > 60 && <div>&gt; establishing secure channel...</div>}
              {progress > 85 && <div className="text-primary">&gt; handshake complete</div>}
            </div>
          </>
        ) : (
          <div className="animate-glitch text-4xl font-black neon-text">ACCESS GRANTED</div>
        )}
      </div>
    </div>
  );
}

function Particles() {
  const dots = Array.from({ length: 40 });
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {dots.map((_, i) => (
        <span
          key={i}
          className="absolute block rounded-full"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            width: `${(i % 4) + 2}px`,
            height: `${(i % 4) + 2}px`,
            background: i % 3 === 0 ? "var(--neon-cyan)" : i % 3 === 1 ? "var(--neon-magenta)" : "var(--neon-violet)",
            opacity: 0.4,
            animation: `float ${4 + (i % 5)}s ease-in-out infinite`,
            animationDelay: `${(i % 7) * 0.3}s`,
            boxShadow: "0 0 8px currentColor",
          }}
        />
      ))}
    </div>
  );
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-0 h-[400px] w-[400px] rounded-full opacity-40 blur-3xl transition-transform duration-200"
      style={{ background: "radial-gradient(circle, oklch(0.82 0.18 200 / 0.4), transparent 70%)" }}
    />
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  const items = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
  return (
    <nav className={`fixed left-1/2 top-4 z-40 -translate-x-1/2 glass rounded-full px-2 transition-all duration-300 ${scrolled ? "py-1 scale-95" : "py-2"}`}>
      <ul className="flex items-center gap-1 text-sm font-medium">
        <li className="px-3 font-display font-bold gradient-text hidden sm:block">H.</li>
        {items.map((it) => (
          <li key={it}>
            <a
              href={`#${it.toLowerCase()}`}
              className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {it}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  const [role, setRole] = useState("");
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const current = ROLES[idx % ROLES.length];
    let i = 0;
    let deleting = false;
    const iv = setInterval(() => {
      if (!deleting) {
        i++;
        setRole(current.slice(0, i));
        if (i === current.length) {
          deleting = true;
          setTimeout(() => {}, 1000);
        }
      } else {
        i--;
        setRole(current.slice(0, i));
        if (i === 0) {
          deleting = false;
          setIdx((n) => n + 1);
          clearInterval(iv);
        }
      }
    }, deleting ? 60 : 100);
    return () => clearInterval(iv);
  }, [idx]);

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center px-6 pt-24 pb-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div className="space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 text-lg font-medium text-primary">
            Hello, I'm <span className="animate-float inline-block">👋</span>
          </div>
          <h1 className="text-5xl font-black leading-[1.05] md:text-7xl">
            <span className="gradient-text">Kanala Chinna</span><br />
            <span className="gradient-text">Hussain Bee</span>
            <span className="ml-2 text-primary">✦</span>
          </h1>
          <p className="text-lg text-foreground/90 font-medium">Computer Science Engineering Student</p>

          <div className="glass rounded-xl border-l-2 border-primary p-4 font-mono text-sm text-primary/90">
            <span className="text-primary">&gt;</span> Building scalable solutions from<br />
            &nbsp;&nbsp;frontend to backend.<span className="animate-blink">_</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { icon: "</>", label: "Full Stack Developer" },
              { icon: "▦", label: "Frontend Developer" },
              { icon: "💡", label: "Problem Solver" },
              { icon: "✎", label: "UI/UX Enthusiast" },
            ].map((r) => (
              <span key={r.label} className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-foreground/90">
                <span className="text-primary font-mono">{r.icon}</span> {r.label}
              </span>
            ))}
          </div>

          <div className="font-mono text-sm text-muted-foreground min-h-[1.5em]">
            &gt; <span className="neon-text">{role}</span><span className="animate-blink">_</span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#" className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground transition-all hover:scale-105"
              style={{ background: "var(--gradient-neon)", boxShadow: "var(--shadow-neon)" }}>
              ⬇ Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold text-foreground transition-all hover:border-primary hover:scale-105">
              ✈ Contact Me
            </a>
          </div>

          <div className="flex gap-3 pt-1">
            {[
              { label: "GitHub", href: "https://github.com/", icon: "🐙" },
              { label: "LinkedIn", href: "https://linkedin.com/", icon: "in" },
              { label: "Email", href: "mailto:hussain@example.com", icon: "✉" },
              { label: "Location", href: "#", icon: "◉" },
            ].map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="glass grid h-11 w-11 place-items-center rounded-full text-primary transition-all hover:scale-110 hover:border-primary">
                <span className="text-sm font-bold">{s.icon}</span>
              </a>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { n: "6+", l: "Projects Completed", i: "🚀" },
              { n: "2+", l: "Internships", i: "💼" },
              { n: "Core", l: "CS Student", i: "🎓" },
              { n: "Always", l: "Learning", i: "</>" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-2xl p-4 text-center">
                <div className="text-primary text-lg mb-1">{s.i}</div>
                <div className="gradient-text text-2xl font-black">{s.n}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-10 rounded-[3rem] opacity-60 blur-3xl"
            style={{ background: "var(--gradient-aurora)" }} />
          <div className="absolute inset-0 animate-rotate-slow pointer-events-none">
            <div className="mx-auto h-[95%] w-[95%] rounded-[2.5rem] border border-primary/20" />
          </div>
          <div className="relative glass rounded-[2rem] p-2 animate-float overflow-hidden"
            style={{ boxShadow: "var(--shadow-neon), var(--shadow-glass)" }}>
            <img
              src={heroPortrait}
              alt="Kanala Chinna Hussain Bee — futuristic developer portrait"
              className="block h-auto w-[min(88vw,560px)] rounded-[1.75rem] object-cover"
              style={{ animation: "float 8s ease-in-out infinite" }}
            />
            <div className="pointer-events-none absolute inset-2 rounded-[1.75rem]"
              style={{ boxShadow: "inset 0 0 60px oklch(0.65 0.28 300 / 0.35)" }} />
          </div>

          {/* Floating code icons */}
          {["</>", "{ }", "AI", "⚡", "◈", "λ"].map((sym, i) => (
            <span
              key={i}
              className="pointer-events-none absolute font-mono text-sm font-bold text-primary opacity-80"
              style={{
                left: `${5 + (i * 17) % 90}%`,
                top: `${(i * 19) % 85}%`,
                animation: `float ${3 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.4}s`,
                textShadow: "0 0 10px currentColor",
              }}
            >
              {sym}
            </span>
          ))}

          {/* Speech bubble */}
          <div className="absolute right-2 top-6 hidden md:block glass rounded-2xl px-4 py-3 text-sm max-w-[200px] animate-float"
            style={{ animationDuration: "5s" }}>
            <div className="text-foreground">Hello! I'm</div>
            <div className="font-bold text-primary">Bee Assistant 🤖</div>
            <div className="text-xs text-muted-foreground mt-1">How can I help you?</div>
            <div className="absolute -bottom-2 left-6 h-4 w-4 rotate-45 glass" style={{ borderTop: 0, borderLeft: 0 }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function AIGirlSvg() {
  return (
    <svg viewBox="0 0 200 240" className="h-72 w-56">
      <defs>
        <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.65 0.28 300)" />
          <stop offset="1" stopColor="oklch(0.7 0.3 330)" />
        </linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.85 0.05 60)" />
          <stop offset="1" stopColor="oklch(0.75 0.06 40)" />
        </linearGradient>
        <radialGradient id="laptopGlow">
          <stop offset="0" stopColor="oklch(0.85 0.19 200)" stopOpacity="0.9" />
          <stop offset="1" stopColor="oklch(0.85 0.19 200)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* laptop glow */}
      <ellipse cx="100" cy="200" rx="90" ry="30" fill="url(#laptopGlow)" />
      {/* body */}
      <path d="M60 200 Q60 150 100 150 Q140 150 140 200 Z" fill="oklch(0.3 0.1 280)" />
      {/* neck */}
      <rect x="90" y="130" width="20" height="20" fill="url(#skin)" />
      {/* head */}
      <ellipse cx="100" cy="100" rx="34" ry="38" fill="url(#skin)" />
      {/* hair back */}
      <path d="M60 100 Q60 50 100 50 Q140 50 140 100 Q140 80 130 75 Q120 60 100 60 Q80 60 70 75 Q60 80 60 100 Z" fill="url(#hair)" />
      {/* hair side */}
      <path d="M62 100 Q55 140 68 155 L75 130 Z" fill="url(#hair)" />
      <path d="M138 100 Q145 140 132 155 L125 130 Z" fill="url(#hair)" />
      {/* eyes (blinking) */}
      <ellipse cx="88" cy="102" rx="3" ry="4" fill="oklch(0.85 0.19 200)">
        <animate attributeName="ry" values="4;0.3;4;4;4" dur="4s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="112" cy="102" rx="3" ry="4" fill="oklch(0.85 0.19 200)">
        <animate attributeName="ry" values="4;0.3;4;4;4" dur="4s" repeatCount="indefinite" />
      </ellipse>
      {/* mouth */}
      <path d="M92 118 Q100 122 108 118" stroke="oklch(0.5 0.15 15)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* headset */}
      <path d="M66 90 Q100 60 134 90" stroke="oklch(0.85 0.19 200)" strokeWidth="2" fill="none" />
      <circle cx="64" cy="95" r="5" fill="oklch(0.85 0.19 200)" />
      <circle cx="136" cy="95" r="5" fill="oklch(0.85 0.19 200)" />
      {/* laptop */}
      <rect x="50" y="185" width="100" height="8" rx="2" fill="oklch(0.25 0.05 275)" />
      <rect x="55" y="160" width="90" height="28" rx="2" fill="oklch(0.15 0.04 275)" stroke="oklch(0.85 0.19 200)" strokeWidth="1" />
      <text x="100" y="178" textAnchor="middle" fontSize="8" fill="oklch(0.85 0.19 200)" fontFamily="monospace">&gt;_ code</text>
    </svg>
  );
}

function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <div className="mb-2 font-mono text-xs uppercase tracking-[0.4em] text-primary">// {id}</div>
          <h2 className="text-4xl font-black md:text-5xl gradient-text">{title}</h2>
          {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function About() {
  const cards = [
    { icon: "🎓", title: "Education", text: "Computer Science student focused on AI, systems, and web engineering." },
    { icon: "💼", title: "Internships", text: "Shipped real features in production teams and collaborated on agile sprints." },
    { icon: "🎯", title: "Goals", text: "Build AI-driven products that feel magical, fast, and human." },
    { icon: "🏆", title: "Achievements", text: "Hackathon wins, open source contributions, and 20+ projects shipped." },
  ];
  return (
    <Section id="about" title="About Me" subtitle="A quick snapshot of who I am and where I'm going.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <div key={c.title} className="glass group relative overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-2 hover:border-primary"
            style={{ animationDelay: `${i * 100}ms` }}>
            <div className="mb-3 text-3xl">{c.icon}</div>
            <h3 className="mb-2 font-display text-lg font-bold text-primary">{c.title}</h3>
            <p className="text-sm text-muted-foreground">{c.text}</p>
            <div className="absolute inset-x-0 -bottom-1 h-1 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: "var(--gradient-neon)" }} />
          </div>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Tools I use to build futuristic experiences.">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {SKILLS.map((s) => (
          <TiltCard key={s.name}>
            <div className="glass relative overflow-hidden rounded-xl p-5 text-center transition-shadow hover:shadow-[var(--shadow-neon)]">
              <div className="mb-2 text-4xl neon-text">{s.icon}</div>
              <div className="font-display font-bold">{s.name}</div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full" style={{ width: `${s.level}%`, background: "var(--gradient-neon)" }} />
              </div>
              <div className="mt-1 font-mono text-xs text-muted-foreground">{s.level}%</div>
            </div>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale(1.03)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={reset} className="transition-transform duration-200 ease-out">
      {children}
    </div>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="Selected builds — click through for demos and code.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <TiltCard key={p.title}>
            <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all hover:border-primary">
              <div className="mb-4 flex h-32 items-center justify-center rounded-lg" style={{ background: "var(--gradient-aurora)" }}>
                <span className="font-mono text-4xl gradient-text">{p.title.split(" ").map(w => w[0]).join("").slice(0,2)}</span>
              </div>
              <h3 className="mb-2 font-display text-xl font-bold">{p.title}</h3>
              <p className="mb-4 flex-1 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mb-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full border border-primary/30 bg-primary/5 px-2.5 py-0.5 font-mono text-xs text-primary">{t}</span>
                ))}
              </div>
              <div className="flex gap-2">
                <a href={p.demo} className="flex-1 rounded-lg text-center px-3 py-2 text-sm font-semibold text-primary-foreground" style={{ background: "var(--gradient-neon)" }}>Live Demo</a>
                <a href={p.repo} className="flex-1 rounded-lg border border-primary/40 px-3 py-2 text-center text-sm font-semibold text-primary hover:bg-primary/10">GitHub</a>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Roadmap" subtitle="My journey so far — and where it's heading.">
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 h-full w-0.5 md:left-1/2" style={{ background: "var(--gradient-neon)" }} />
        <div className="space-y-10">
          {TIMELINE.map((t, i) => (
            <div key={t.year} className={`relative flex flex-col md:flex-row ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}>
              <div className="absolute left-4 top-2 -translate-x-1/2 md:left-1/2">
                <div className="h-4 w-4 rounded-full border-2 border-primary bg-background animate-pulse-glow" />
              </div>
              <div className={`ml-12 md:ml-0 md:w-5/12 ${i % 2 === 0 ? "" : "md:pl-8"} ${i % 2 === 0 ? "md:pr-8" : ""}`}>
                <div className="glass rounded-xl p-5">
                  <div className="font-mono text-xs text-primary">{t.year}</div>
                  <h3 className="mt-1 font-display text-lg font-bold">{t.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function GitHubSection() {
  const stats = [
    { label: "Repositories", value: "32+" },
    { label: "Commits", value: "1.4k" },
    { label: "Languages", value: "8" },
    { label: "Stars", value: "120+" },
  ];
  return (
    <Section id="github" title="GitHub" subtitle="Where the code lives.">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-6 text-center">
            <div className="text-4xl font-black gradient-text">{s.value}</div>
            <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 glass rounded-2xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="font-display font-bold">Contribution Grid</div>
          <div className="font-mono text-xs text-muted-foreground">last 12 weeks</div>
        </div>
        <div className="grid grid-cols-[repeat(12,1fr)] gap-1.5">
          {Array.from({ length: 12 * 7 }).map((_, i) => {
            const intensity = (Math.sin(i * 0.6) + 1) / 2;
            return (
              <div
                key={i}
                className="aspect-square rounded-sm"
                style={{
                  background: `oklch(0.85 0.19 200 / ${0.1 + intensity * 0.8})`,
                  boxShadow: intensity > 0.7 ? "0 0 6px oklch(0.85 0.19 200 / 0.6)" : "none",
                }}
              />
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Section id="contact" title="Contact" subtitle="Let's build something wild together.">
      <form
        onSubmit={(e) => { e.preventDefault(); setSent(true); }}
        className="glass mx-auto max-w-2xl rounded-2xl p-8 space-y-4"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-primary">Name</label>
            <input required className="w-full rounded-lg border border-primary/20 bg-background/50 px-4 py-3 font-sans outline-none transition focus:border-primary focus:shadow-[0_0_15px_oklch(0.82_0.18_200/0.3)]" />
          </div>
          <div>
            <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-primary">Email</label>
            <input required type="email" className="w-full rounded-lg border border-primary/20 bg-background/50 px-4 py-3 font-sans outline-none transition focus:border-primary focus:shadow-[0_0_15px_oklch(0.82_0.18_200/0.3)]" />
          </div>
        </div>
        <div>
          <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-primary">Message</label>
          <textarea required rows={5} className="w-full rounded-lg border border-primary/20 bg-background/50 px-4 py-3 font-sans outline-none transition focus:border-primary focus:shadow-[0_0_15px_oklch(0.82_0.18_200/0.3)]" />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg py-3 font-display font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
          style={{ background: "var(--gradient-neon)", boxShadow: "var(--shadow-neon)" }}
        >
          {sent ? "✓ Transmission Sent" : "Transmit Message →"}
        </button>
      </form>
    </Section>
  );
}

function Footer() {
  const links = [
    { label: "GitHub", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Email", href: "mailto:hello@example.com" },
    { label: "Resume", href: "#" },
  ];
  return (
    <footer className="relative z-10 border-t border-primary/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Hussain · Built with ⚡ and neon
        </div>
        <div className="flex items-center gap-4 text-sm">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-muted-foreground transition-colors hover:text-primary">{l.label}</a>
          ))}
        </div>
        <a href="#home" className="glass rounded-full px-4 py-2 text-xs font-mono text-primary hover:shadow-[var(--shadow-neon)] transition-shadow">
          ↑ Launch to top
        </a>
      </div>
    </footer>
  );
}

function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: "bot" | "you"; text: string }[]>([
    { from: "bot", text: "Hi 👋 I'm Hussain's AI Assistant. Ask me about Skills, Projects, Resume, or Contact." },
  ]);
  const [input, setInput] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const q = input.trim();
    const lower = q.toLowerCase();
    let reply = "Try asking about: skills, projects, resume, or contact.";
    if (lower.includes("skill")) reply = "Hussain works with HTML, CSS, JS, Python, Java, SQL, Git & more.";
    else if (lower.includes("project")) reply = "Check the Projects section — 6+ live builds with demos & repos.";
    else if (lower.includes("resume")) reply = "Grab the resume from the footer link — PDF, always up to date.";
    else if (lower.includes("contact") || lower.includes("email")) reply = "Scroll to the Contact section or use the email link in the footer.";
    setMessages((m) => [...m, { from: "you", text: q }, { from: "bot", text: reply }]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open && (
        <div className="mb-3 flex h-96 w-80 flex-col overflow-hidden rounded-2xl glass">
          <div className="flex items-center justify-between border-b border-primary/20 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
              <span className="font-display text-sm font-bold">AI Assistant</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-primary">✕</button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 ${m.from === "you" ? "text-primary-foreground" : "glass text-foreground"}`}
                  style={m.from === "you" ? { background: "var(--gradient-neon)" } : {}}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-primary/20 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me..."
              className="flex-1 rounded-full border border-primary/20 bg-background/50 px-3 py-2 text-sm outline-none focus:border-primary"
            />
            <button className="rounded-full px-4 py-2 text-sm font-bold text-primary-foreground" style={{ background: "var(--gradient-neon)" }}>→</button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI Assistant"
        className="flex h-14 w-14 items-center justify-center rounded-full text-2xl text-primary-foreground animate-pulse-glow"
        style={{ background: "var(--gradient-neon)" }}
      >
        {open ? "✕" : "🤖"}
      </button>
    </div>
  );
}
