import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code2,
  Database,
  MonitorSmartphone,
  Cpu,
  ChevronDown,
  Menu,
  X,
  Briefcase,
  GraduationCap,
  User,
  Wrench,
  Globe,
} from "lucide-react";
import { useInView } from "react-intersection-observer";

// ── Brand SVG Icons ───────────────────────────────────────────────────────────
const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// ── Animated Section Wrapper ──────────────────────────────────────────────────
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ── Skill Badge ───────────────────────────────────────────────────────────────
function SkillBadge({ label }: { label: string }) {
  return (
    <span className="px-3 py-1 text-sm font-medium bg-violet-500/10 text-violet-300 border border-violet-500/30 rounded-full hover:bg-violet-500/20 hover:border-violet-400/50 transition-all duration-200 cursor-default">
      {label}
    </span>
  );
}

// ── Project Card ──────────────────────────────────────────────────────────────
function ProjectCard({
  title,
  description,
  tech,
  github,
  category,
  delay = 0,
}: {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  category: string;
  delay?: number;
}) {
  const categoryColors: Record<string, string> = {
    "AI / ML": "from-pink-500 to-rose-600",
    "Full Stack": "from-violet-500 to-indigo-600",
    "Frontend": "from-cyan-500 to-blue-600",
  };
  const gradient = categoryColors[category] ?? "from-violet-500 to-indigo-600";

  return (
    <AnimatedSection delay={delay}>
      <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/50 hover:bg-white/[0.08] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10 h-full flex flex-col">
        <div className={`inline-flex self-start px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${gradient} text-white mb-4`}>
          {category}
        </div>
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((t) => (
            <span key={t} className="px-2 py-0.5 text-xs bg-white/5 text-gray-300 border border-white/10 rounded-md">
              {t}
            </span>
          ))}
        </div>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors"
          >
            <GithubIcon size={15} /> View on GitHub <ExternalLink size={13} />
          </a>
        )}
      </div>
    </AnimatedSection>
  );
}

// ── Skill Group ───────────────────────────────────────────────────────────────
function SkillGroup({
  icon: Icon,
  title,
  skills,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  skills: string[];
  delay?: number;
}) {
  return (
    <AnimatedSection delay={delay}>
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/30 transition-all duration-300 h-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-violet-500/20 rounded-lg">
            <Icon size={20} className="text-violet-400" />
          </div>
          <h3 className="font-bold text-white">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <SkillBadge key={s} label={s} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
    setActiveSection(id);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans">

      {/* ── NAV ────────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/10 shadow-lg" : ""}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => scrollTo("home")} className="text-xl font-black tracking-tight">
            <span className="text-white">Rania</span>
            <span className="text-violet-400">.</span>
          </button>
          {/* Desktop */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className={`text-sm font-medium transition-colors hover:text-violet-400 ${activeSection === link.id ? "text-violet-400" : "text-gray-300"}`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <a
            href="mailto:rania.hagras.refaat@gmail.com"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-500 rounded-full text-sm font-semibold transition-colors"
          >
            Hire Me
          </a>
          {/* Mobile toggle */}
          <button className="md:hidden text-gray-300" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/10 px-6 pb-6">
            <ul className="flex flex-col gap-4 pt-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button onClick={() => scrollTo(link.id)} className="text-gray-300 hover:text-violet-400 font-medium text-sm transition-colors">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/60 via-[#0a0a0f]/50 to-[#0a0a0f]" />
        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 border border-violet-500/30 rounded-full text-violet-300 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Available for opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
            <span className="text-white">Rania </span>
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Refaat
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-medium mb-3">
            Full Stack Developer
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Building scalable web applications with{" "}
            <span className="text-violet-400 font-semibold">.NET</span> &amp;{" "}
            <span className="text-violet-400 font-semibold">Angular</span>.
            Passionate about clean code and great user experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollTo("projects")}
              className="px-8 py-3 bg-violet-600 hover:bg-violet-500 rounded-full font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="px-8 py-3 border border-white/20 hover:border-violet-500/50 rounded-full font-semibold text-gray-300 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
            >
              Get In Touch
            </button>
          </div>
          <div className="flex justify-center gap-5 mt-10">
            <a
              href="https://github.com/raniaref3at"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 hover:bg-violet-500/20 border border-white/10 hover:border-violet-500/40 rounded-full text-gray-400 hover:text-violet-300 transition-all duration-200"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/-raniarefaat-/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/5 hover:bg-violet-500/20 border border-white/10 hover:border-violet-500/40 rounded-full text-gray-400 hover:text-violet-300 transition-all duration-200"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="mailto:rania.hagras.refaat@gmail.com"
              className="p-3 bg-white/5 hover:bg-violet-500/20 border border-white/10 hover:border-violet-500/40 rounded-full text-gray-400 hover:text-violet-300 transition-all duration-200"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
        <button
          onClick={() => scrollTo("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-violet-400 transition-colors animate-bounce"
        >
          <ChevronDown size={28} />
        </button>
      </section>

      {/* ── ABOUT ──────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium mb-4">
                <User size={14} /> About Me
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">Who I Am</h2>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection delay={100}>
              <div className="space-y-5 text-gray-400 leading-relaxed">
                <p className="text-lg text-gray-300">
                  I'm a{" "}
                  <span className="text-violet-400 font-semibold">Full Stack Developer</span> with hands-on experience in{" "}
                  <span className="text-white font-medium">.NET</span> and{" "}
                  <span className="text-white font-medium">Angular</span>, focused on building scalable and efficient web applications.
                </p>
                <p>
                  Passionate about delivering high-quality software solutions and collaborating with cross-functional teams to achieve successful project outcomes.
                </p>
                <p>
                  I hold a{" "}
                  <span className="text-gray-200 font-medium">
                    Bachelor's Degree in Computer Science and Artificial Intelligence
                  </span>{" "}
                  from Helwan University (2020–2024), graduating with a Very Good degree and an A+ in my Graduation Project.
                </p>
                <div className="pt-2">
                  <a
                    href="mailto:rania.hagras.refaat@gmail.com"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-full font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/25"
                  >
                    <Mail size={15} /> Say Hello
                  </a>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: GraduationCap, label: "Education", value: "B.Sc CS & AI", sub: "Helwan University" },
                  { icon: Briefcase, label: "Experience", value: "Internship", sub: "ITI — .NET & Angular" },
                  { icon: MapPin, label: "Location", value: "Sheikh Zayed / Mansoura", sub: "Egypt" },
                  { icon: Globe, label: "Languages", value: "English / Arabic", sub: "Bilingual" },
                ].map(({ icon: Icon, label, value, sub }, i) => (
                  <div
                    key={label}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-violet-500/30 transition-all duration-300"
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <div className="p-2 bg-violet-500/20 rounded-lg w-fit mb-3">
                      <Icon size={18} className="text-violet-400" />
                    </div>
                    <p className="text-xs text-gray-500 mb-1">{label}</p>
                    <p className="text-white font-semibold text-sm">{value}</p>
                    <p className="text-gray-500 text-xs">{sub}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── SKILLS ─────────────────────────────────────────────────────── */}
      <section id="skills" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium mb-4">
                <Wrench size={14} /> Tech Stack
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">Technical Skills</h2>
            </div>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <SkillGroup
              icon={Code2}
              title="Languages"
              skills={["C#", "Python", "SQL"]}
              delay={0}
            />
            <SkillGroup
              icon={Database}
              title="Backend Development"
              skills={["ASP.NET MVC", "ASP.NET Core", "ASP.NET Web API", "RESTful APIs", "Entity Framework Core", "LINQ"]}
              delay={80}
            />
            <SkillGroup
              icon={MonitorSmartphone}
              title="Frontend Development"
              skills={["Angular", "JavaScript", "HTML", "CSS", "Bootstrap"]}
              delay={160}
            />
            <SkillGroup
              icon={Cpu}
              title="Concepts"
              skills={["OOP", "RESTful Architecture", "MVC Architecture", "Authentication & Authorization", "Database Design", "Problem Solving"]}
              delay={240}
            />
            <SkillGroup
              icon={Wrench}
              title="Tools & Version Control"
              skills={["Git", "GitHub", "n8n"]}
              delay={320}
            />
            <SkillGroup
              icon={Globe}
              title="Languages Spoken"
              skills={["English — Very Good", "Arabic — Native"]}
              delay={400}
            />
          </div>
        </div>
      </section>

      {/* ── PROJECTS ───────────────────────────────────────────────────── */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium mb-4">
                <Code2 size={14} /> Work
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">Featured Projects</h2>
              <p className="text-gray-400 mt-3 max-w-xl mx-auto">
                A selection of projects spanning AI, full-stack, and frontend development.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard
              category="AI / ML"
              title="UAE Real Estate Chatbot"
              description="An intelligent chatbot powered by OpenAI for answering real estate queries in the UAE. Leverages NLP for natural conversation and property recommendations."
              tech={["Python", "OpenAI API", "NLP"]}
              github="https://github.com/raniaref3at/Real-Estate-Chatbot"
              delay={0}
            />
            <ProjectCard
              category="AI / ML"
              title="Biomedical Named Entity Recognition"
              description="A Named Entity Recognition (NER) model for biomedical text, identifying medical terms, diseases, drugs, and genes from clinical literature."
              tech={["Python", "NLP", "Machine Learning"]}
              github="https://github.com/raniaref3at/Named-Entity-Recognition"
              delay={80}
            />
            <ProjectCard
              category="Full Stack"
              title="Honey Store — E-Commerce App"
              description="A fully-featured e-commerce web application for an online honey store, including product listings, cart, authentication, and order management."
              tech={["ASP.NET MVC", "C#", "EF Core", "SQL Server", "Identity", "Bootstrap"]}
              github="https://github.com/raniaref3at/E-Commerce"
              delay={160}
            />
            <ProjectCard
              category="Full Stack"
              title="Pharmacy System"
              description="A pharmacy management system handling inventory, prescriptions, and sales records with role-based access control."
              tech={["PHP", "MySQL", "HTML", "CSS"]}
              delay={240}
            />
            <ProjectCard
              category="Frontend"
              title="Finance Tracker"
              description="A responsive personal finance tracker for managing income, expenses, and budgets, with visual summaries and dynamic data rendering."
              tech={["Bootstrap", "CSS", "HTML", "JavaScript"]}
              github="https://github.com/raniaref3at/finance-tracker"
              delay={320}
            />
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ─────────────────────────────────────────────────── */}
      <section id="experience" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium mb-4">
                <Briefcase size={14} /> Journey
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">Experience &amp; Education</h2>
            </div>
          </AnimatedSection>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500 via-violet-500/50 to-transparent hidden md:block" />
            <div className="space-y-8">

              {/* Internship */}
              <AnimatedSection delay={0}>
                <div className="md:pl-16 relative">
                  <div className="hidden md:flex absolute left-0 top-0 w-12 h-12 bg-violet-600 rounded-full items-center justify-center shadow-lg shadow-violet-500/30">
                    <Briefcase size={20} />
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 transition-all duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-white font-bold text-lg">Fullstack Development Internship</h3>
                      <span className="text-xs text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full px-3 py-1 whitespace-nowrap">
                        Oct 2025 – Feb 2026
                      </span>
                    </div>
                    <p className="text-violet-300 font-semibold mb-1">Information Technology Institute (ITI)</p>
                    <p className="text-gray-400 text-sm">
                      Fullstack Development using .NET &amp; Angular — intensive hands-on program covering modern web application development.
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Freelance */}
              <AnimatedSection delay={100}>
                <div className="md:pl-16 relative">
                  <div className="hidden md:flex absolute left-0 top-0 w-12 h-12 bg-indigo-600 rounded-full items-center justify-center shadow-lg shadow-indigo-500/30">
                    <Code2 size={20} />
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 transition-all duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-white font-bold text-lg">AI Model Trainer &amp; Code Reviewer</h3>
                      <span className="text-xs text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full px-3 py-1 whitespace-nowrap">
                        Nov 2024 – May 2025
                      </span>
                    </div>
                    <p className="text-violet-300 font-semibold mb-1">Freelance</p>
                    <p className="text-gray-400 text-sm">
                      Trained and evaluated AI models, reviewed code for quality and correctness, and provided feedback to improve model performance on coding tasks.
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Education */}
              <AnimatedSection delay={200}>
                <div className="md:pl-16 relative">
                  <div className="hidden md:flex absolute left-0 top-0 w-12 h-12 bg-purple-600 rounded-full items-center justify-center shadow-lg shadow-purple-500/30">
                    <GraduationCap size={20} />
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 transition-all duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-white font-bold text-lg">B.Sc. Computer Science &amp; Artificial Intelligence</h3>
                      <span className="text-xs text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full px-3 py-1 whitespace-nowrap">
                        2020 – 2024
                      </span>
                    </div>
                    <p className="text-violet-300 font-semibold mb-1">Helwan University</p>
                    <div className="flex flex-wrap gap-3 mt-3">
                      <span className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 rounded-full px-3 py-1">
                        Very Good Degree
                      </span>
                      <span className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-full px-3 py-1">
                        A+ Graduation Project
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium mb-4">
              <Mail size={14} /> Contact
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Let's Work Together</h2>
            <p className="text-gray-400 mb-12 leading-relaxed max-w-xl mx-auto">
              I'm currently open to new opportunities. Whether you have a project in mind or just want to say hi — feel free to reach out!
            </p>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="grid sm:grid-cols-3 gap-5 mb-12">
              <a
                href="mailto:rania.hagras.refaat@gmail.com"
                className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 hover:bg-white/[0.08] transition-all duration-300 flex flex-col items-center gap-3"
              >
                <div className="p-3 bg-violet-500/20 rounded-full group-hover:bg-violet-500/30 transition-colors">
                  <Mail size={22} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Email</p>
                  <p className="text-sm text-gray-300 font-medium break-all">rania.hagras.refaat@gmail.com</p>
                </div>
              </a>
              <a
                href="tel:+2001211710435"
                className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 hover:bg-white/[0.08] transition-all duration-300 flex flex-col items-center gap-3"
              >
                <div className="p-3 bg-violet-500/20 rounded-full group-hover:bg-violet-500/30 transition-colors">
                  <Phone size={22} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Phone</p>
                  <p className="text-sm text-gray-300 font-medium">+20 01211710435</p>
                </div>
              </a>
              <div className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 hover:bg-white/[0.08] transition-all duration-300 flex flex-col items-center gap-3 cursor-default">
                <div className="p-3 bg-violet-500/20 rounded-full group-hover:bg-violet-500/30 transition-colors">
                  <MapPin size={22} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Location</p>
                  <p className="text-sm text-gray-300 font-medium">Sheikh Zayed / Mansoura, Egypt</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="flex justify-center gap-4">
              <a
                href="https://www.linkedin.com/in/-raniarefaat-/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 hover:border-blue-400/50 rounded-full text-blue-300 hover:text-blue-200 font-medium text-sm transition-all duration-200"
              >
                <LinkedinIcon size={18} /> LinkedIn
              </a>
              <a
                href="https://github.com/raniaref3at"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full text-gray-300 hover:text-white font-medium text-sm transition-all duration-200"
              >
                <GithubIcon size={18} /> GitHub
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/10 py-8 px-6 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-violet-400 font-medium">Rania Refaat</span>
        </p>
      </footer>
    </div>
  );
}
