import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowDownToLine,
  ArrowRight,
  Award,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  HeartPulse,
  Home,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  Trophy,
  UserRound,
  Wrench,
  X,
  Linkedin,
  Facebook,
  Cpu,
  Blocks,
  Globe2,
  BookOpen,
  Network,
  Zap,
  Terminal,
  Sun,
  Moon,
  ChevronRight,
  Monitor,
} from "lucide-react";
import data from "./data/portfolio.json";
import TechBackground from "./components/TechBackground.jsx";

gsap.registerPlugin(ScrollTrigger);

const NAV = [
  { id: "home", text: "Home", icon: Home },
  { id: "about", text: "About", icon: UserRound },
  { id: "skills", text: "Skills", icon: Wrench },
  { id: "projects", text: "Projects", icon: Code2 },
  { id: "experience", text: "Experience", icon: BriefcaseBusiness },
  { id: "achievements", text: "Achievements", icon: Trophy },
  { id: "contact", text: "Contact", icon: Mail },
];

const ROLES = [
  "AI Engineer",
  "Full-Stack Developer",
  "Undergraduate Teaching Assistant",
  "UI/UX Designer",
  "Problem Solver",
];

const ICONS = [Code2, Blocks, BrainCircuit, Cpu];
const SOCIAL = [
  { label: "GitHub", url: "https://github.com/hamim0047", Icon: Github },
  {
    label: "LinkedIn",
    url: "https://linkedin.com/in/muhammad-hamim-196466277/",
    Icon: Linkedin,
  },
  { label: "Email", url: "mailto:hamim2310047@bscse.uiu.ac.bd", Icon: Mail },
];

function SectionHeading({ Icon, label, subtitle }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span className="eyebrow-line" /> EXPLORE
      </p>
      <h2>
        <Icon size={25} strokeWidth={2.1} aria-hidden="true" /> {label}
      </h2>
      <p>{subtitle}</p>
    </div>
  );
}

function RoleTypewriter() {
  const [role, setRole] = useState(ROLES[0]);
  const reduceMotion = useRef(false);
  useEffect(() => {
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion.current) return;
    let currentIndex = 0;
    let length = ROLES[0].length;
    let deleting = false;
    let timer;
    const tick = () => {
      const text = ROLES[currentIndex];
      if (!deleting) {
        if (length < text.length) {
          length++;
          setRole(text.slice(0, length));
          timer = setTimeout(tick, 82);
        } else {
          deleting = true;
          timer = setTimeout(tick, 1550);
        }
      } else {
        if (length > 0) {
          length--;
          setRole(text.slice(0, length));
          timer = setTimeout(tick, 34);
        } else {
          deleting = false;
          currentIndex = (currentIndex + 1) % ROLES.length;
          timer = setTimeout(tick, 240);
        }
      }
    };
    timer = setTimeout(tick, 1500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <span className="role-text">
      {role}
      <span className="role-caret" aria-hidden="true" />
    </span>
  );
}

function ThemeToggle({ theme, onToggle, compact = false }) {
  const isLight = theme === "light";
  return (
    <button
      className={compact ? "theme-toggle theme-toggle-compact" : "theme-toggle"}
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      title={`Switch to ${isLight ? "dark" : "light"} mode`}
    >
      {isLight ? <Moon size={17} /> : <Sun size={17} />}
      <span>{isLight ? "Dark" : "Light"} mode</span>
    </button>
  );
}

function TerminalLanding({ onEnter, theme, onToggleTheme }) {
  useEffect(() => {
    const onKey = (event) => {
      if (
        event.key === "Enter" &&
        !event.repeat &&
        !["BUTTON", "A", "INPUT", "TEXTAREA"].includes(event.target?.tagName)
      )
        onEnter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onEnter]);

  return (
    <section className="terminal-landing" aria-label="Portfolio welcome screen">
      <div className="terminal-topbar">
        <a
          className="terminal-brand"
          href="#welcome"
          aria-label="Hamim terminal home"
        >
          <span className="terminal-brand-mark">
            <Terminal size={18} />
          </span>{" "}
          HAMIM<span className="terminal-brand-dot">_</span>
        </a>
        <div className="terminal-top-status">
          <span className="status-pulse" /> SYSTEM ONLINE{" "}
          <span className="terminal-version">PORTFOLIO OS v1.0</span>
        </div>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
      </div>

      <div className="terminal-stage" id="welcome">
        <div className="terminal-copy">
          <p className="terminal-overline">
            <span>root@hamim</span>:~$ ./initialize_portfolio.sh
          </p>
          <div className="terminal-code-line">
            <span className="terminal-prompt">&gt;</span> Initializing developer
            interface
            <span className="terminal-caret" />
          </div>
          <p className="terminal-status-line">
            <CheckCircle2 size={15} /> Core modules loaded <span>OK</span>
          </p>
          <p className="terminal-status-line">
            <CheckCircle2 size={15} /> Projects and experience indexed{" "}
            <span>OK</span>
          </p>
          <p className="terminal-status-line">
            <CheckCircle2 size={15} /> Ready for user input <span>OK</span>
          </p>

          <div className="terminal-title-block">
            <p className="terminal-label">WELCOME TO HAMIM'S PORTFOLIO</p>

            <h1 className="terminal-punchline">
              Turning Ideas into
              <span> Intelligence.</span>
              <br />
              Building Innovation Through
              <span> Code.</span>
            </h1>

            <p className="terminal-subtitle">
              AI ENGINEER <i>//</i> FULL-STACK DEVELOPER
            </p>
          </div>

          <button className="enter-button" type="button" onClick={onEnter}>
            <Terminal size={19} /> <span>ENTER PORTFOLIO</span>{" "}
            <ChevronRight size={20} className="enter-arrow" />
          </button>
          <p className="terminal-hint">
            <span>PRESS ENTER</span> or click the button to continue
          </p>
        </div>

        <div className="terminal-visual" aria-hidden="true">
          <div className="terminal-orbit terminal-orbit-a" />
          <div className="terminal-orbit terminal-orbit-b" />
          <div className="terminal-monitor">
            <div className="monitor-top">
              <span />
              <span />
              <span />
              <b>hamim://portfolio</b>
              <Monitor size={14} />
            </div>
            <div className="monitor-content">
              <div className="monitor-sidebar">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="monitor-editor">
                <p>
                  <i>01</i> <b>const</b> developer = {"{"}
                </p>
                <p>
                  <i>02</i> &nbsp; name: <em>'Hamim'</em>,
                </p>
                <p>
                  <i>03</i> &nbsp; focus: <em>'AI + Web'</em>,
                </p>
                <p>
                  <i>04</i> &nbsp; build: <em>'useful things'</em>
                </p>
                <p>
                  <i>05</i> {"}"};
                </p>
                <div className="monitor-output">
                  <span>✓</span> build successful <b>100%</b>
                </div>
              </div>
            </div>
          </div>
          <div className="visual-chip chip-top">
            <Code2 size={17} />
            <span>BUILD</span>
          </div>
          <div className="visual-chip chip-right">
            <BrainCircuit size={18} />
            <span>THINK</span>
          </div>
          <div className="visual-chip chip-bottom">
            <Cpu size={18} />
            <span>INNOVATE</span>
          </div>
          <div className="visual-scanline" />
        </div>
      </div>

      <div className="terminal-footer">
        <span>© {new Date().getFullYear()} HAMIM</span>
        <span>
          DESIGNED WITH CURIOSITY <b>◆</b> BUILT WITH CODE
        </span>
        <span>BD / UTC+6</span>
      </div>
    </section>
  );
}

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: [0, 0.15, 0.3, 0.6] },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="logo"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="Hamim, home"
        >
          <span>H</span>amim<span className="logo-dot">.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav
          className={open ? "nav open" : "nav"}
          id="main-nav"
          aria-label="Main navigation"
        >
          {NAV.map(({ id, text, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "nav-link current" : "nav-link"}
              onClick={() => setOpen(false)}
              aria-current={active === id ? "page" : undefined}
            >
              <Icon size={15} aria-hidden="true" /> {text}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/hamim_resume.pdf"
            download
            onClick={() => setOpen(false)}
          >
            <ArrowDownToLine size={15} /> Resume
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const [avatarMissing, setAvatarMissing] = useState(false);
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker">
            <span className="status-pulse" /> Available for collaboration
          </span>
          <p className="greeting">Hello! Meet</p>
          <h1>
            Hamim<span className="hero-period">.</span>
          </h1>
          <div className="role-wrap">
            <RoleTypewriter />
          </div>
          <p className="hero-description">
            I’m a Full-Stack Developer specializing in building scalable,
            efficient, and visually appealing web solutions. My focus is on
            crafting intuitive user experiences and writing clean, maintainable
            code.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              View Projects <ArrowRight size={17} />
            </a>
            <a
              href="/hamim_resume.pdf"
              download
              className="button button-outline"
            >
              <ArrowDownToLine size={17} /> Resume
            </a>
          </div>
          <div className="socials">
            {SOCIAL.map(({ label, url, Icon }) => (
              <a
                key={label}
                href={url}
                target={url.startsWith("https") ? "_blank" : undefined}
                rel={
                  url.startsWith("https") ? "noopener noreferrer" : undefined
                }
                aria-label={label}
              >
                <Icon size={19} />
              </a>
            ))}
            <span className="social-caption">LET'S CONNECT</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="portrait-frame">
            <img
              src={avatarMissing ? "/image-placeholder.svg" : "/image.jpg"}
              alt="Hamim portrait (add your image.jpg to the public folder)"
              onError={() => setAvatarMissing(true)}
            />
          </div>
          <div className="floating-pill top-pill">
            <Sparkles size={16} /> Build · Learn · Innovate
          </div>
          <a className="floating-pill bottom-pill" href="#contact">
            <Mail size={16} /> Contact Me <ArrowRight size={15} />
          </a>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}


function About() {
  const stats = [
    {
      number: "3.99",
      suffix: "/ 4.00",
      label: "CGPA",
      icon: GraduationCap,
      featured: true,
    },
    {
      number: "136",
      suffix: "/ 138",
      label: "Credits Completed",
      icon: BookOpen,
      featured: true,
    },
    {
      number: "15+",
      suffix: "",
      label: "Projects Completed",
      icon: Code2,
    },
    {
      number: "2",
      suffix: "",
      label: "Hardware Projects",
      icon: Cpu,
    },
  ];

  const creditProgress = (136 / 138) * 100;

  return (
    <section id="about" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={UserRound}
          label="About Me"
          subtitle="Academic excellence, technical expertise, and a passion for innovation"
        />

        <div className="about-layout">
          <div className="surface about-text">
            <div className="academic-badge">
              <GraduationCap size={17} />
              ACADEMIC EXCELLENCE
            </div>

            <h3 className="about-title">
              Passionate About Technology.
              <span> Driven by Excellence.</span>
            </h3>

            <p>{data.about}</p>

            <div className="academic-summary">
              <div className="academic-summary-header">
                <span>
                  <GraduationCap size={17} />
                  Academic Profile
                </span>
                <span className="academic-cgpa">3.99 / 4.00</span>
              </div>

              <div className="academic-summary-detail">
                <span>Credit Completion</span>
                <strong>136 / 138</strong>
              </div>

              <div
                className="academic-progress-track"
                role="progressbar"
                aria-label="Degree credit completion"
                aria-valuemin={0}
                aria-valuemax={138}
                aria-valuenow={136}
              >
                <div
                  className="academic-progress-fill"
                  style={{
                    width: `${creditProgress}%`,
                  }}
                />
              </div>

              <div className="academic-progress-footer">
                <span>{creditProgress.toFixed(2)}% Completed</span>
                <span>2 Credits Remaining</span>
              </div>
            </div>

            <div className="about-highlights">
              <span>
                <GraduationCap size={16} />
                United International University
              </span>

              <span>
                <MapPin size={16} />
                Bangladesh
              </span>
            </div>
          </div>

          <div className="stats-grid">
            {stats.map(({ number, suffix, label, icon: Icon, featured }) => (
              <div
                className={`surface stat-card ${
                  featured ? "academic-stat" : ""
                }`}
                key={label}
              >
                <div className="stat-icon">
                  <Icon size={22} strokeWidth={1.9} />
                </div>

                <div className="stat-number">
                  <strong>{number}</strong>
                  {suffix && <small>{suffix}</small>}
                </div>

                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


function Skills() {
  return (
    <section id="skills" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={Wrench}
          label="Skills & Technologies"
          subtitle="Technologies and tools I use across software, AI and embedded projects"
        />
        <div className="skills-grid">
          {data.skills.map((category, index) => {
            const Icon = ICONS[index];
            return (
              <article className="surface skill-card" key={category.title}>
                <div className="skill-icon">
                  <Icon size={22} />
                </div>
                <h3>{category.title}</h3>
                <div className="tag-list">
                  {category.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={Code2}
          label="Featured Projects"
          subtitle="Selected work across AI, healthcare, full-stack development, robotics and IoT"
        />
        <div className="projects-grid">
          {data.projects.map((project) => (
            <a
              className="surface project-card"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              key={project.title}
              aria-label={`View ${project.title} on GitHub`}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} concept illustration`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="image-corner">
                  <ExternalLink size={16} />
                </span>
              </div>
              <div className="project-body">
                <div className="project-head">
                  <h3>{project.title}</h3>
                  <Github size={19} />
                </div>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="section-cta">
          <a
            className="button button-outline"
            href="https://github.com/hamim0047?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={17} /> View All GitHub Repositories{" "}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}


function Experience() {
  const workExperience = data.experience.filter(
    (item) => item.type !== "volunteer",
  );

  const volunteerExperience = data.experience.filter(
    (item) => item.type === "volunteer",
  );

  const renderExperienceCards = (items, volunteer = false) => (
    <div className="experience-grid">
      {items.map((job, index) => (
        <article
          className={`surface experience-card ${
            volunteer ? "volunteer-card" : "work-card"
          }`}
          key={`${job.title}-${index}`}
        >
          <div className="job-head">
            <div className="job-icon">
              {volunteer ? (
                <HeartPulse size={20} />
              ) : (
                <BriefcaseBusiness size={20} />
              )}
            </div>

            <span className="date-pill">{job.dates}</span>
          </div>

          <h3>{job.title}</h3>

          <ul>
            {job.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );

  return (
    <section id="experience" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={BriefcaseBusiness}
          label="Experience"
          subtitle="Professional growth, teaching, leadership and community involvement"
        />

        {workExperience.length > 0 && (
          <div className="experience-group">
            <div className="experience-category-header">
              <div className="experience-category-icon">
                <BriefcaseBusiness size={23} />
              </div>

              <div>
                <h3>Professional Work Experience</h3>
                <p>
                  Professional roles, technical contributions and teaching
                  experience
                </p>
              </div>
            </div>

            {renderExperienceCards(workExperience)}
          </div>
        )}

        {volunteerExperience.length > 0 && (
          <div className="experience-group">
            <div className="experience-category-header">
              <div className="experience-category-icon volunteer-icon">
                <HeartPulse size={23} />
              </div>

              <div>
                <h3>Volunteering & Leadership Experience</h3>
                <p>
                  Community engagement, organizational leadership and voluntary
                  contributions
                </p>
              </div>
            </div>

            {renderExperienceCards(volunteerExperience, true)}
          </div>
        )}
      </div>
    </section>
  );
}


function Achievements() {
  return (
    <section id="achievements" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={Trophy}
          label="Achievements"
          subtitle="Highlights from competitions, research and project showcases"
        />
        <div className="achievements-grid">
          {data.achievements.map((award, i) => (
            <article className="surface achievement-card" key={award.title}>
              <div className="award-icon">
                {i === 0 ? <Trophy size={21} /> : <Award size={21} />}
              </div>
              <div>
                <h3>{award.title}</h3>
                <p>{award.description}</p>
                <div className="tag-list">
                  {award.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const update = (e) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const send = (e) => {
    e.preventDefault();
    const { name, email, message } = values;
    const subject = encodeURIComponent(`Portfolio Message from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`,
    );
    window.location.href = `mailto:hamim2310047@bscse.uiu.ac.bd?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={Mail}
          label="Contact"
          subtitle="Let's get in touch"
        />
        <div className="contact-grid">
          <div className="contact-info">
            <p className="eyebrow">
              <span className="eyebrow-line" /> LET'S COLLABORATE
            </p>
            <h3>
              Have an idea?
              <br />
              <span>Let's build it.</span>
            </h3>
            <p>
              Open to collaboration, internships, and project-based engagements.
            </p>
            <div className="contact-links">
              <a href="mailto:hamim2310047@bscse.uiu.ac.bd">
                <Mail size={19} />
                <span>hamim2310047@bscse.uiu.ac.bd</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="https://wa.me/8801319817781"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone size={19} />
                <span>+8801319817781</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="https://linkedin.com/in/muhammad-hamim-196466277/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={19} />
                <span>Muhammad Hamim · LinkedIn</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="https://www.facebook.com/muhammad.hamim.886006/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={19} />
                <span>Muhammad Hamim · Facebook</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <form className="surface contact-form" onSubmit={send}>
            <h3>Send a Message</h3>
            <p>This opens your email app with a prepared message.</p>
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              name="name"
              value={values.name}
              onChange={update}
              required
              placeholder="Your name"
              autoComplete="name"
            />
            <label htmlFor="contact-email">Your Email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={values.email}
              onChange={update}
              required
              placeholder="you@example.com"
              autoComplete="email"
            />
            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              rows="5"
              name="message"
              value={values.message}
              onChange={update}
              required
              placeholder="Tell me about your project..."
            />
            <button className="button button-primary" type="submit">
              Send Message <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function App() {
  const appRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("hamim-portfolio-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });

  const toggleTheme = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("hamim-portfolio-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    if (!entered) return undefined;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-copy > *",
        { y: 19, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.09,
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".hero-visual",
        { y: 25, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          delay: 0.18,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.utils.toArray(".section-reveal").forEach((section) => {
        const heading = section.querySelector(".section-heading");
        if (!heading) return;
        gsap.fromTo(
          heading,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "all",
            scrollTrigger: { trigger: section, start: "top 85%", once: true },
          },
        );
      });
    }, appRef);
    return () => ctx.revert();
  }, [entered]);

  const enterPortfolio = () => {
    setEntered(true);
    window.setTimeout(() => window.scrollTo(0, 0), 30);
  };

  return (
    <div
      className={entered ? "app" : "app terminal-active"}
      data-theme={theme}
      ref={appRef}
    >
      <TechBackground theme={theme} />
      {!entered ? (
        <TerminalLanding
          onEnter={enterPortfolio}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      ) : (
        <>
          <Header theme={theme} onToggleTheme={toggleTheme} />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Contact />
          </main>
          <footer>
            <div className="container footer-inner">
              <a href="#home" className="logo">
                <span>H</span>amim<span className="logo-dot">.</span>
              </a>
              <p>© {new Date().getFullYear()} Hamim. All rights reserved.</p>
              <a href="#home" className="back-top">
                Back to top ↑
              </a>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
export default App;
