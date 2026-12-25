import React from "react";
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

function ThemeToggle({ theme, onToggle, compact = false }) {
  const isDark = theme === "dark";

  return (
    <button
      className={`theme-toggle${compact ? " theme-toggle-compact" : ""}`}
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
      <span>{isDark ? "Light mode" : "Dark mode"}</span>
    </button>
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
            href={`${import.meta.env.BASE_URL}hamim_resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <ExternalLink size={15} /> Resume
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </div>
    </header>
  );
}

const HERO_ROLES = [
  "Research Assistant",
  "AI Engineer",
  "Undergraduate Teaching Assistant",
  "Full-Stack Developer",
  "HCI Researcher",
  "UI/UX Designer",
];

function Hero() {
  const [avatarMissing, setAvatarMissing] = useState(false);
  const [foregroundMissing, setForegroundMissing] = useState(false);
  const [roleText, setRoleText] = useState(HERO_ROLES[0]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return undefined;

    let roleIndex = 0;
    let characterIndex = HERO_ROLES[0].length;
    let deleting = true;
    let timer;

    const typeNext = () => {
      const currentRole = HERO_ROLES[roleIndex];

      if (deleting) {
        characterIndex = Math.max(0, characterIndex - 1);

        setRoleText(currentRole.slice(0, characterIndex));

        if (characterIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % HERO_ROLES.length;

          timer = window.setTimeout(typeNext, 260);
        } else {
          timer = window.setTimeout(typeNext, 38);
        }

        return;
      }

      const nextRole = HERO_ROLES[roleIndex];

      characterIndex = Math.min(nextRole.length, characterIndex + 1);

      setRoleText(nextRole.slice(0, characterIndex));

      if (characterIndex === nextRole.length) {
        deleting = true;
        timer = window.setTimeout(typeNext, 1750);
      } else {
        timer = window.setTimeout(typeNext, 78);
      }
    };

    timer = window.setTimeout(typeNext, 1750);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="hero-section">
      {/* Hero metadata */}

      <div className="hero-meta">
        <span>
          <i /> AVAILABLE FOR OPPORTUNITIES
        </span>

        <span>DHAKA / BANGLADESH</span>

        <span>PORTFOLIO / MMXXVI</span>
      </div>

      <div className="container hero-grid">
        {/* LEFT SIDE */}

        <div className="hero-copy">
          <span className="hero-kicker">
            SOFTWARE ENGINEER / AI & FULL-STACK
          </span>

          <h2 className="editorial-title">
            Beyond
            <br />
            <em>algorithms,</em>
            <br />
            creating intelligence
            <br />
            that <em>matters</em>
            <span>.</span>
          </h2>

          <p className="hero-description">
            Computer Science and Engineering student at United International
            University, passionate about Artificial Intelligence, Human-Computer
            Interaction, and software engineering. Building intelligent,
            scalable, and human-centered solutions through research, innovation,
            and technology.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore Projects <ArrowRight size={17} />
            </a>

            <a href="#contact" className="button button-outline">
              Get in Touch
            </a>

            <a
              href="https://github.com/hamim0047"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={22} strokeWidth={1.8} />
            </a>

            <a
              href="https://linkedin.com/in/muhammad-hamim-196466277/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={22} strokeWidth={1.8} />
            </a>
          </div>

          <div className="hero-bottom-line">
            <span>hamim2310047@bscse.uiu.ac.bd</span>
            <span>Dhaka, Bangladesh</span>
          </div>
        </div>

        {/* RIGHT SIDE — HERO IMAGE */}

        <div className="hero-visual editorial-poster">
          {/* Layer 1: Original image */}

          <div className="poster-image-wrap">
            <img
              className="poster-sketch-image"
              src={avatarMissing ? "/image-placeholder.svg" : "/image.jpeg"}
              alt="Hamim"
              onError={() => setAvatarMissing(true)}
            />
          </div>

          {/* Layer 2: Animated role text */}

          <div className="poster-role-switcher" aria-label="Professional role">
            <span className="poster-role-label" aria-hidden="true">
              {roleText}

              <span className="poster-role-caret" aria-hidden="true" />
            </span>
          </div>

          {/* Layer 3: Foreground portrait */}

          {!avatarMissing && !foregroundMissing && (
            <img
              className="poster-foreground"
              src="/image-foreground.png"
              alt=""
              aria-hidden="true"
              onError={() => setForegroundMissing(true)}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function SkillsMarquee() {
  const base = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

  const skillIcons = {
    Python: `${base}/python/python-original.svg`,
    Java: `${base}/java/java-original.svg`,
    C: `${base}/c/c-original.svg`,
    "C++": `${base}/cplusplus/cplusplus-original.svg`,
    JavaScript: `${base}/javascript/javascript-original.svg`,

    "React.js": `${base}/react/react-original.svg`,
    "Node.js": `${base}/nodejs/nodejs-original.svg`,
    "Express.js": `${base}/express/express-original.svg`,
    HTML: `${base}/html5/html5-original.svg`,
    CSS: `${base}/css3/css3-original.svg`,
    "Tailwind CSS": `${base}/tailwindcss/tailwindcss-original.svg`,
    MySQL: `${base}/mysql/mysql-original.svg`,

    TensorFlow: `${base}/tensorflow/tensorflow-original.svg`,
    PyTorch: `${base}/pytorch/pytorch-original.svg`,
    "Scikit-learn": `${base}/scikitlearn/scikitlearn-original.svg`,
    Pandas: `${base}/pandas/pandas-original.svg`,
    NumPy: `${base}/numpy/numpy-original.svg`,
    Matplotlib: `${base}/matplotlib/matplotlib-original.svg`,
    OpenCV: `${base}/opencv/opencv-original.svg`,

    "Hugging Face Transformers":
      "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",

    ESP32: `${base}/embeddedc/embeddedc-original.svg`,
    "Sensors & IoT": `${base}/arduino/arduino-original.svg`,
    WebSockets: `${base}/socketio/socketio-original.svg`,
    "Git & GitHub": `${base}/github/github-original.svg`,
    "REST APIs": `${base}/postman/postman-original.svg`,
    JavaFX: `${base}/java/java-original.svg`,
  };

  const skills = data.skills.flatMap((category) =>
    category.items.map((name) => ({
      name,
      icon: skillIcons[name],
    })),
  );

  return (
    <section
      className="skills-marquee"
      aria-label="Technical skills and technologies"
    >
      <div className="marquee-window">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div
              className="marquee-group"
              key={group}
              aria-hidden={group === 1}
            >
              {skills.map(({ name, icon }) => (
                <div className="marquee-item" key={name}>
                  {icon ? (
                    <img
                      src={icon}
                      alt=""
                      className="marquee-skill-icon"
                      data-skill={name}
                      width={30}
                      height={30}
                      draggable={false}
                      onError={(e) => {
                        e.currentTarget.style.visibility = "hidden";
                      }}
                    />
                  ) : (
                    <Code2 size={30} aria-hidden="true" />
                  )}

                  <span>{name}</span>

                  <span className="marquee-separator" aria-hidden="true" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const stats = [
    {
      number: "15+",
      label: "Projects Completed",
      icon: Code2,
    },
    {
      number: "2",
      label: "Hardware Projects",
      icon: Cpu,
    },
    {
      number: "10+",
      label: "Core Skills",
      icon: Blocks,
    },
    {
      number: "6+",
      label: "Project Achievements",
      icon: Trophy,
    },
  ];

  return (
    <section id="about" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={UserRound}
          label="About Me"
          subtitle="Research, technology, and human-centered innovation"
        />

        <div className="about-layout">
          <div className="surface about-text">
            <div className="academic-badge">
              <Cpu size={17} />
              RESEARCH & INNOVATION
            </div>

            <h3 className="about-title">
              Passionate About Technology.
              <span> Driven by Innovation.</span>
            </h3>

            <p>
              I am a Computer Science and Engineering undergraduate, Research
              Assistant, and technology enthusiast passionate about developing
              intelligent and human-centered solutions to real-world challenges.
            </p>

            <p>
              My research interests span Artificial Intelligence, Human-Computer
              Interaction, Computer Vision, and AI-driven healthcare
              technologies. I am particularly interested in bridging the gap
              between advanced computational systems and meaningful human
              experiences.
            </p>

            <p>
              Alongside research, I work on full-stack development, intelligent
              automation, IoT systems, and UI/UX design, transforming innovative
              ideas into practical, accessible, and impactful digital solutions.
            </p>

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
            {stats.map(({ number, label, icon: Icon }) => (
              <div className="surface stat-card" key={label}>
                <div className="stat-icon">
                  <Icon size={22} strokeWidth={1.9} />
                </div>

                <div className="stat-number">
                  <strong>{number}</strong>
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
  const base = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

  const skillIcons = {
    Python: `${base}/python/python-original.svg`,
    Java: `${base}/java/java-original.svg`,
    C: `${base}/c/c-original.svg`,
    "C++": `${base}/cplusplus/cplusplus-original.svg`,
    JavaScript: `${base}/javascript/javascript-original.svg`,

    "React.js": `${base}/react/react-original.svg`,
    "Node.js": `${base}/nodejs/nodejs-original.svg`,
    "Express.js": `${base}/express/express-original.svg`,
    HTML: `${base}/html5/html5-original.svg`,
    CSS: `${base}/css3/css3-original.svg`,
    "Tailwind CSS": `${base}/tailwindcss/tailwindcss-original.svg`,
    MySQL: `${base}/mysql/mysql-original.svg`,

    TensorFlow: `${base}/tensorflow/tensorflow-original.svg`,
    PyTorch: `${base}/pytorch/pytorch-original.svg`,
    "Scikit-learn": `${base}/scikitlearn/scikitlearn-original.svg`,
    Pandas: `${base}/pandas/pandas-original.svg`,
    NumPy: `${base}/numpy/numpy-original.svg`,
    Matplotlib: `${base}/matplotlib/matplotlib-original.svg`,
    OpenCV: `${base}/opencv/opencv-original.svg`,

    "Hugging Face Transformers":
      "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",

    ESP32: `${base}/embeddedc/embeddedc-original.svg`,
    "Sensors & IoT": `${base}/arduino/arduino-original.svg`,
    WebSockets: `${base}/socketio/socketio-original.svg`,
    "Git & GitHub": `${base}/github/github-original.svg`,
    "REST APIs": `${base}/postman/postman-original.svg`,
    JavaFX: `${base}/java/java-original.svg`,
  };

  const categoryIcons = [Code2, Blocks, BrainCircuit, Cpu];

  return (
    <section id="skills" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={Code2}
          label="Skills & Technologies"
          subtitle="Technologies and tools I use across software, AI and embedded projects."
        />

        <div className="skills-grid">
          {data.skills.map((category, index) => {
            const Icon = categoryIcons[index] || Code2;

            return (
              <div className="surface skill-card" key={category.title}>
                <div className="skill-category-icon">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <h3 className="skill-category-title">{category.title}</h3>

                <div className="skill-items">
                  {category.items.map((skill) => (
                    <div className="skill-tag" key={skill}>
                      {skillIcons[skill] ? (
                        <img
                          src={skillIcons[skill]}
                          alt=""
                          className="skill-tech-icon"
                          loading="lazy"
                          draggable={false}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <Code2 size={19} />
                      )}

                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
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
  const [values, setValues] = useState({
    name: "",
    email: "",
    message: "",
  });

  const update = (e) =>
    setValues((v) => ({
      ...v,
      [e.target.name]: e.target.value,
    }));

  const send = (e) => {
    e.preventDefault();

    const { name, email, message } = values;

    const subject = encodeURIComponent(`Portfolio Message from ${name.trim()}`);

    const body = encodeURIComponent(
      `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`,
    );

    window.location.href = `mailto:hamim2310047@bscse.uiu.ac.bd?subject=${subject}&body=${body}`;
  };

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "hamim2310047@bscse.uiu.ac.bd",
      href: "mailto:hamim2310047@bscse.uiu.ac.bd",
    },
    {
      icon: Phone,
      label: "WhatsApp",
      value: "+8801319817781",
      href: "https://wa.me/8801319817781",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Muhammad Hamim",
      href: "https://linkedin.com/in/muhammad-hamim-196466277/",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View my repositories",
      href: "https://github.com/YOUR_USERNAME",
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: "Muhammad Hamim",
      href: "https://www.facebook.com/muhammad.hamim.886006/",
    },
  ];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Left-side contact information
      gsap.from(".contact-info", {
        x: -35,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#contact .contact-grid",
          start: "top 85%",
          once: true,
        },
      });

      // Right-side contact form
      gsap.from(".contact-form", {
        x: 35,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#contact .contact-grid",
          start: "top 85%",
          once: true,
        },
      });

      // Staggered social links
      gsap.from(".contact-link-card", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#contact .contact-links",
          start: "top 90%",
          once: true,
        },
      });

      // Staggered form fields
      gsap.from(".contact-field", {
        y: 15,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#contact .contact-form",
          start: "top 85%",
          once: true,
        },
      });
    }, "#contact");

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="content-section section-reveal">
      <div className="container">
        <SectionHeading
          Icon={Mail}
          label="Contact"
          subtitle="Great things start with a conversation."
        />

        <div className="contact-grid">
          {/* Contact information */}

          <div className="contact-info">
            <div className="contact-availability">
              <span className="availability-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <h3 className="contact-headline">
              Have an idea?
              <br />
              <span>Let's build it.</span>
            </h3>

            <p className="contact-description">
              I'm always open to meaningful conversations, research
              collaborations, and exciting opportunities. Let's create something
              impactful together.
            </p>

            <div className="contact-links">
              {contactLinks.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("https") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="contact-link-card"
                >
                  <div className="contact-link-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <div className="contact-link-details">
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </div>

                  <ArrowRight size={18} className="contact-link-arrow" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}

          <form className="surface contact-form" onSubmit={send}>
            <div className="contact-form-icon">
              <Send size={24} strokeWidth={1.8} />
            </div>

            <h3>Send a message.</h3>

            <p>Tell me what you have in mind.</p>

            <div className="contact-field">
              <label htmlFor="contact-name">Your Name</label>

              <input
                id="contact-name"
                name="name"
                value={values.name}
                onChange={update}
                required
                placeholder="John Doe"
                autoComplete="name"
              />
            </div>

            <div className="contact-field">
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
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message</label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={values.message}
                onChange={update}
                required
                placeholder="Tell me about your idea..."
              />
            </div>

            <button
              className="button button-primary contact-submit"
              type="submit"
            >
              Send Message
              <Send size={18} />
            </button>

            <div className="contact-form-note">
              <Mail size={14} />
              Opens your preferred email app
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function App() {
  const appRef = useRef(null);
  const [entered, setEntered] = useState(true);
  const [introMounted, setIntroMounted] = useState(true);
  const [introVisible, setIntroVisible] = useState(true);
  const [introText, setIntroText] = useState("");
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
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setIntroMounted(false);
      setIntroVisible(false);
      return undefined;
    }

    const name = "Hamim";
    let index = 0;
    let typeTimer;
    let exitTimer;
    let removeTimer;

    const typeNext = () => {
      index += 1;
      setIntroText(name.slice(0, index));

      if (index < name.length) {
        typeTimer = window.setTimeout(typeNext, 145);
      } else {
        exitTimer = window.setTimeout(() => {
          setIntroVisible(false);
          removeTimer = window.setTimeout(() => {
            setIntroMounted(false);
          }, 750);
        }, 750);
      }
    };

    typeTimer = window.setTimeout(typeNext, 300);

    return () => {
      window.clearTimeout(typeTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    root.style.colorScheme = theme;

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
      className={`app ${theme}${entered ? "" : " terminal-active"}`}
      data-theme={theme}
      ref={appRef}
    >
      <style>{`
        .name-intro {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg, #171915);
          color: var(--ink, #eeeee7);
          opacity: 0;
          visibility: hidden;
          transition: opacity .72s ease, visibility .72s ease;
        }
        .name-intro.is-visible {
          opacity: 1;
          visibility: visible;
        }
        .name-intro.is-leaving {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .name-intro-text {
          font-family: var(--head, 'Manrope', sans-serif);
          font-size: clamp(64px, 13vw, 150px);
          line-height: 1;
          font-weight: 800;
          letter-spacing: -.09em;
        }
        .name-intro-caret {
          display: inline-block;
          width: 3px;
          height: clamp(48px, 9vw, 112px);
          margin-left: 12px;
          background: var(--accent, #c4d2a0);
          vertical-align: middle;
          animation: nameBlink .8s steps(2, start) infinite;
        }
        @keyframes nameBlink { to { visibility: hidden; } }
        @media (prefers-reduced-motion: reduce) {
          .name-intro { display: none; }
          .name-intro-caret { animation: none; }
        }
      `}</style>

      {introMounted && (
        <div
          className={`name-intro${introVisible ? " is-visible" : " is-leaving"}`}
          aria-label="Welcome to Hamim's portfolio"
          aria-live="polite"
        >
          <span className="name-intro-text">{introText}</span>
          <span className="name-intro-caret" aria-hidden="true" />
        </div>
      )}

      <>
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <SkillsMarquee />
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
    </div>
  );
}
export default App;
