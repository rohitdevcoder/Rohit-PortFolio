"use client";
import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ShoppingBag,
  UtensilsCrossed,
  MonitorSmartphone,
  Server,
  Code2,
  Trophy,
  GraduationCap,
  Sun,
  Moon,
  Award,
  FileBraces,
  SquareMousePointer,
  Calculator,
  Building2,
  Gavel,
} from "lucide-react";

// Dynamic theme mapping guarantees the toggle works regardless of the Tailwind environment config
const getTheme = (isDark: boolean) => ({
  wrapper: isDark
    ? "bg-[#050505] text-zinc-100 selection:bg-white selection:text-zinc-900"
    : "bg-[#F5F5F5] text-zinc-900 selection:bg-zinc-900 selection:text-white",
  grid: isDark ? "bg-zinc-800 border-zinc-800" : "bg-zinc-200 border-zinc-200",
  panel: isDark ? "bg-[#111]" : "bg-white",
  logo: isDark ? "bg-white" : "bg-black",
  textMain: isDark ? "text-white" : "text-zinc-900",
  textStandard: isDark ? "text-zinc-200" : "text-zinc-900",
  textMuted: isDark ? "text-zinc-400" : "text-zinc-500",
  textFaint: isDark ? "text-zinc-500" : "text-zinc-400",
  textList: isDark ? "text-zinc-300" : "text-zinc-700",
  btnHover: isDark
    ? "hover:bg-zinc-800 text-white"
    : "hover:bg-zinc-100 text-zinc-900",
  linkHover: isDark ? "hover:text-white" : "hover:text-black",
  divider: isDark ? "border-zinc-800" : "border-zinc-100",
  tagBg: isDark ? "bg-zinc-800" : "bg-zinc-100",
  tagText: isDark ? "text-zinc-300" : "text-zinc-600",
  iconStandout: isDark ? "text-zinc-100" : "text-zinc-900",
  iconFaint: isDark ? "text-zinc-600" : "text-zinc-300",
  pillBg: isDark ? "bg-zinc-800/50" : "bg-zinc-50",
  gradeBg: isDark ? "bg-white text-black" : "bg-black text-white",
  gradeBgSecondary: isDark
    ? "bg-zinc-800 text-white"
    : "bg-zinc-200 text-black",
  outroBg: isDark ? "bg-white text-zinc-900" : "bg-zinc-900 text-white",
  outroBtn: isDark ? "bg-zinc-900 text-white" : "bg-white text-black",
});

const projectsData = [
  {
    id: "fincalcumate",
    shortName: "FinCalcuMate",
    title: "FinCalcuMate",
    icon: Calculator,
    description:
    "A scalable full-stack platform housing 70+ dynamic utility calculators. Engineered for high performance and optimal user experience by implementing Cloudflare Pages, Edge Runtime, technical SEO strategies, Google Analytics integration, and customizable downloadable reporting features.",
    tech: ["Next Js","TypeScript" ,"Tailwind", "MongoDB","Express js", "Node.js","Multer","Cloudinary", "Node mailer", "Cloudflare", "Hostinger"],
    date: "March 2026",
    // github: "https://github.com/rohitdevcoder",
    demo: "https://fincalcumate.com", // Add your live link here
  },
  {
    id: "asquare-innovations",
    shortName: "Asquare Innovations",
    title: "Asquare Innovations",
    icon: Building2 ,
    description:
    "A responsive, full-stack B2B corporate platform optimized for ultra-fast, scalable performance. Built a custom backend admin panel for seamless lead and data management, and accelerated client onboarding by implementing conversion-focused UI features, including dynamic time-slot scheduling, automated email routing, and direct WhatsApp integration.",
    tech: ["Next Js","TypeScript" ,"Tailwind", "MongoDB","Express js","Multer","Cloudinary", "Node.js","Node mailer", "Cloudflare"],
    date: "Feb 2026",
    // github: "https://github.com/rohitdevcoder",
    demo: "https://asquare-frontend.pages.dev", // Add your live link here
  },
  {
    id: "roye-fab",
    shortName: "Royel Fab",
    title: "Royel Fab",
    icon: ShoppingBag,
    description:
      "A MERN-based e-commerce platform with a responsive React frontend and Node.js backend, including automated email features using Nodemailer.",
    tech: ["React", "Tailwind","Express js","Multer","Cloudinary", "MongoDB","Node mailer", "Node.js"],
    date: "June 2025",
    github: "https://github.com/rohitdevcoder/RoyelFab",
    demo: "https://royel-fab.onrender.com", // Add your live link here
  },

  {
    id: "idfresh",
    shortName: "ID Fresh Food",
    title: "ID Fresh Food",
    icon: UtensilsCrossed,
    description:
      "A mobile-first website redesign that was officially selected for the Reimagine Round 2 project. Engineered a highly engaging, premium user experience by integrating GSAP to drive sophisticated scroll animations, dynamic visual storytelling, and seamless micro-interactions.",
    tech: ["HTML/CSS", "JS", "GSAP", "Anime.js"],
    date: "Jul 2024",
    github: "https://github.com/rohitdevcoder/idfresh-food",
    demo: "https://brainiacs-dominator-reimgine-round2.vercel.app", // Add your live link here
  },
  {
    id: "bidding-wale",
    shortName: "Bidding Wale UI",
    title: "Bidding Wale",
    icon: Gavel,
    description:
      "Designed a complete end-to-end UI for a tender listing platform as a freelance project using Figma, delivering responsive, high-fidelity mockups for both desktop and mobile with a strong focus on intuitive user experience.",
    tech: ["UI/UX", "Figma"],
    date: "March 2025",
    // github: "https://github.com/rohitdevcoder",
    demo: "https://www.figma.com/design/R5XaYzJSAycfOMUlEtb2z2/Bidding-wale-all-design-Experience?node-id=1-3&p=f", // Add your live link here
  }
];

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      setIsDark(true);
    }
  }, []);

  const theme = getTheme(isDark);

  return (
    <div
      className={`min-h-screen ${theme.wrapper} flex justify-center transition-colors duration-300`}
    >
      {/* Main Layout Wrapper */}
      <div
        className={`w-full ${theme.grid} border grid grid-cols-1 md:grid-cols-3 gap-px shadow-sm transition-colors duration-300`}
      >
        {/* --- HEADER --- */}
        <header
          className={`col-span-1 md:col-span-3 ${theme.panel} p-6 md:px-10 flex flex-col sm:flex-row justify-between items-center relative z-10 transition-colors duration-300`}
        >
          <div className="text-xl font-bold tracking-tighter mb-4 sm:mb-0 flex items-center gap-2">
            <div
              className={`w-4 h-4 ${theme.logo} transition-colors duration-300`}
            ></div>
            ROHIT MONDAL
          </div>
          <div
            className={`flex items-center space-x-4 md:space-x-6 text-sm font-medium ${theme.textMuted}`}
          >
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full ${theme.btnHover} transition-colors cursor-pointer mr-4`}
              aria-label="Toggle Dark Mode"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <a
              href="mailto:therohitmondaltech@gmail.com"
              className={`${theme.linkHover} transition-colors items-center gap-2 hidden sm:flex`}
            >
              <Mail className="w-4 h-4" /> Email
            </a>
            <a
              href="https://github.com/rohitdevcoder"
              target="_blank"
              rel="noreferrer"
              className={`${theme.linkHover} transition-colors flex items-center gap-2`}
            >
              <Github className="w-4 h-4" /> Github
            </a>
            <a
              href="https://www.linkedin.com/in/rohit-mondal-9737b0290"
              target="_blank"
              rel="noreferrer"
              className={`${theme.linkHover} transition-colors flex items-center gap-2`}
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </header>

        {/* --- HERO SECTION --- */}
        <section
          className={`col-span-1 md:col-span-2 ${theme.panel} p-10 md:p-16 flex flex-col justify-center transition-colors duration-300`}
        >
          <div className="inline-flex items-center space-x-2 mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span
              className={`text-xs font-semibold ${theme.textFaint} uppercase tracking-widest`}
            >
              Available for work
            </span>
          </div>

          <h1
            className={`text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.1] mb-6 ${theme.textMain}`}
          >
            Full Stack Developer <br className="hidden md:block" />& UI/UX
            Designer.
          </h1>

          <p
            className={`text-lg md:text-xl ${theme.textMuted} max-w-xl leading-relaxed`}
          >
            A third-year ECE student at Aliah University. I design, develop, and
            deploy dynamic, user-centric digital experiences from concept to
            launch.
          </p>
        </section>

        {/* --- CONTACT / QUICK INFO --- */}
        <section
          className={`col-span-1 ${theme.panel} p-10 md:p-16 flex flex-col justify-between transition-colors duration-300`}
        >
          <div>
            <p
              className={`text-xs font-semibold ${theme.textFaint} uppercase tracking-widest mb-4`}
            >
              Location
            </p>
            <p className={`font-medium text-lg ${theme.textStandard}`}>
              Kolkata, West Bengal, India
            </p>
          </div>
          <div className="mt-12">
            <p
              className={`text-xs font-semibold ${theme.textFaint} uppercase tracking-widest mb-4`}
            >
              Contact
            </p>
            <a
              href="tel:+919830264476"
              className={`text-lg font-medium hover:underline block mb-2 ${theme.textStandard}`}
            >
              +91 9830264476
            </a>
            <a
              href="mailto:therohitmondaltech@gmail.com"
              className={`text-lg font-medium hover:underline block break-all ${theme.textStandard}`}
            >
              therohitmondaltech@gmail.com
            </a>
          </div>
          <div className={`mt-12 pt-8 border-t ${theme.divider}`}>
            <a
              href="https://drive.google.com/file/d/1uswK8WMey3J9nqTTKIWITsbAM4_oO-a7/view"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 text-sm font-bold hover:gap-3 transition-all ${theme.textStandard}`}
            >
              View My Resume <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* --- SECTION TITLE: PROJECTS --- */}
        <div
          className={`col-span-1 ${theme.panel} p-10 md:p-16 flex flex-col justify-center min-h-75 transition-colors duration-300`}
        >
          <p
            className={`text-xs font-semibold ${theme.textFaint} uppercase tracking-widest mb-4`}
          >
            01. Portfolio
          </p>
          <h2
            className={`text-3xl md:text-4xl font-bold tracking-tight ${theme.textMain}`}
          >
            Selected
            <br />
            Works
          </h2>
        </div>

        {/* --- DYNAMIC PROJECTS SECTION --- */}
        {projectsData.map((project) => (
          <div
            key={project.id}
            onClick={() =>
              setActiveProject(activeProject === project.id ? null : project.id)
            }
            className={`group relative col-span-1 ${theme.panel} min-h-75 flex items-center justify-center p-8 overflow-hidden cursor-pointer transition-colors duration-300`}
          >
            {/* Logo View */}
            <div
              className={`flex items-center gap-3 text-2xl font-bold ${theme.textMain} transition-all duration-500 lg:group-hover:-translate-y-4 lg:group-hover:opacity-0 lg:group-hover:scale-95 ${activeProject === project.id ? "-translate-y-4 opacity-0 scale-95" : ""}`}
            >
              <project.icon className="w-8 h-8" />
              <span>{project.shortName}</span>
            </div>

            {/* Hover / Active Details View */}
            <div
              className={`absolute inset-0 p-8 flex flex-col justify-center ${theme.panel} transition-all duration-500 z-10 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 ${activeProject === project.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              {/* Header with Links */}
              <div className="flex justify-between items-start mb-3">
                <h3 className={`font-bold text-xl ${theme.textMain}`}>
                  {project.title}
                </h3>
                <div className="flex gap-3">
              {project.github && <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()} // Prevents the card from toggling when clicking the link
                    className={`${theme.textMuted} ${theme.linkHover} transition-colors`}
                    title="View Source Code"
                  >
                    <Github className="w-5 h-5" />
                  </a>} 
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`${theme.textMuted} ${theme.linkHover} transition-colors`}
                    title="Live Demo"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <p className={`${theme.textMuted} text-sm leading-relaxed mb-6`}>
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 ${theme.tagBg} ${theme.tagText} rounded-sm`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Corner Date Label */}
            <div
              className={`absolute bottom-6 left-6 text-xs font-medium ${theme.textFaint} lg:group-hover:opacity-0 transition-opacity ${activeProject === project.id ? "opacity-0" : ""}`}
            >
              {project.date}
            </div>
          </div>
        ))}

        {/* --- SECTION TITLE: SKILLS --- */}
        <div
          className={`col-span-1 ${theme.panel} p-10 md:p-16 flex flex-col justify-center min-h-75 transition-colors duration-300`}
        >
          <p
            className={`text-xs font-semibold ${theme.textFaint} uppercase tracking-widest mb-4`}
          >
            02. Tech Stack
          </p>
          <h2
            className={`text-3xl md:text-4xl font-bold tracking-tight ${theme.textMain}`}
          >
            Technical
            <br />
            Skills
          </h2>
        </div>

        {/* --- FIXED SKILLS SECTION (Static Layout) --- */}
        <div
          className={`col-span-1 ${theme.panel} p-8 md:p-10 flex flex-col justify-center min-h-75 transition-colors duration-300`}
        >
          <div className="flex items-center gap-3 mb-6">
            <MonitorSmartphone
              className={`w-6 h-6 ${theme.iconStandout}`}
              strokeWidth={1.5}
            />
            <span
              className={`font-bold tracking-widest text-sm uppercase ${theme.iconStandout}`}
            >
              Frontend
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-auto">
            {[
              "React.js",
              "Next js",
              "Context API",
              "Tailwind CSS",
              "HTML5",
              "CSS3",
            ].map((tech) => (
              <span
                key={tech}
                className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1.5 ${theme.pillBg} ${theme.tagText} border ${theme.divider} rounded-sm`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`col-span-1 ${theme.panel} p-8 md:p-10 flex flex-col justify-center min-h-75 transition-colors duration-300`}
        >
          <div className="flex items-center gap-3 mb-6">
            <Server
              className={`w-6 h-6 ${theme.iconStandout}`}
              strokeWidth={1.5}
            />
            <span
              className={`font-bold tracking-widest text-sm uppercase ${theme.iconStandout}`}
            >
              Backend
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-auto">
            {["Node.js", "Express.js", "REST APIs", "MongoDB", "Supabase"].map(
              (tech) => (
                <span
                  key={tech}
                  className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1.5 ${theme.pillBg} ${theme.tagText} border ${theme.divider} rounded-sm`}
                >
                  {tech}
                </span>
              ),
            )}
          </div>
        </div>

        <div
          className={`col-span-1 md:col-span-3 ${theme.panel} p-8 md:p-10 flex flex-col md:flex-row gap-10 items-start justify-between min-h-37.5 transition-colors duration-300`}
        >
          <div className="flex-1 w-full">
            <div className="flex items-center gap-3 mb-6">
              <Code2
                className={`w-5 h-5 ${theme.iconStandout}`}
                strokeWidth={1.5}
              />
              <span
                className={`font-bold tracking-widest text-sm uppercase ${theme.iconStandout}`}
              >
                Languages
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {["TypeScript","JavaScript", "C", "C++"].map((tech) => (
                <span
                  key={tech}
                  className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1.5 ${theme.pillBg} ${theme.tagText} border ${theme.divider} rounded-sm`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className={`hidden md:block  h-24 border-l ${theme.divider}`}></div>
  
          <div className="flex-1 w-full">
            <div className="flex items-center gap-3 mb-6">
              <FileBraces
                className={`w-5 h-5 ${theme.iconStandout}`}
                strokeWidth={1.5}
              />
              <span
                className={`font-bold tracking-widest text-sm uppercase ${theme.iconStandout}`}
              >
                Deployment
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Cloudflare", "Vercel", "Render"].map((tech) => (
                <span
                  key={tech}
                  className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1.5 ${theme.pillBg} ${theme.tagText} border ${theme.divider} rounded-sm`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className={`hidden md:block h-24 border-l ${theme.divider}`}></div>

          <div className="flex-1 w-full">
            <div className="flex items-center gap-3 mb-6">
              <SquareMousePointer
                className={`w-5 h-5 ${theme.iconStandout}`}
                strokeWidth={1.5}
              />
              <span
                className={`font-bold tracking-widest text-sm uppercase ${theme.iconStandout}`}
              >
                Tools & Utilities
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Git",
                "GitHub",
                "Postman",
                "Figma",
                "Canva"
              ].map((tech) => (
                <span
                  key={tech}
                  className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1.5 ${theme.pillBg} ${theme.tagText} border ${theme.divider} rounded-sm`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* --- ACHIEVEMENTS --- */}
        <div
          className={`col-span-1 md:col-span-2 ${theme.panel} p-10 md:p-16 flex flex-col justify-center transition-colors duration-300`}
        >
          <div className="flex items-center gap-3 mb-8">
            <Trophy className={`w-6 h-6 ${theme.iconFaint}`} />
            <h2
              className={`text-2xl font-bold tracking-tight ${theme.textMain}`}
            >
              Achievements
            </h2>
          </div>

          <div className="space-y-8">
            <div
              className={`flex flex-col md:flex-row md:items-start justify-between gap-2 border-b ${theme.divider} pb-6`}
            >
              <div>
                <h3 className={`font-bold text-lg hover:underline ${theme.textMain}`}>
                  <a href="https://drive.google.com/drive/folders/1bvt1EQ7Cfe1ghDYWMFPbX4daawyg4_Rn" target="_blank">1st Place at AURA Tech Fest</a>
                </h3>
                <p className={`text-sm mt-1 ${theme.textMuted}`}>
                  Aliah University • Innovative real-world IoT solution.
                </p>
              </div>
              <span
                className={`text-xs font-bold ${theme.textFaint} tracking-widest uppercase ${theme.pillBg} px-3 py-1 rounded-sm whitespace-nowrap`}
              >
                Feb 2025
              </span>
            </div>

            <div
              className={`flex flex-col md:flex-row md:items-start justify-between gap-2 border-b ${theme.divider} pb-6`}
            >
              <div>
                <h3 className={`font-bold text-lg hover:underline ${theme.textMain}`}>
                 <a href="https://www.linkedin.com/posts/rohit-mondal-9737b0290_webdesign-frontenddevelopment-hackathon-activity-7224596743076601856-0rIB?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEaY1GcBDccmVxl47A22ZmO6O3okC7PD5hk" target="_blank">ReImagine Hackathon Top 50</a> 
                </h3>
                <p className={`text-sm mt-1 ${theme.textMuted}`}>
                  Sheryians Coding School • Selected from a pool of 600 teams.
                </p>
              </div>
              <span
                className={`text-xs font-bold ${theme.textFaint} tracking-widest uppercase ${theme.pillBg} px-3 py-1 rounded-sm whitespace-nowrap`}
              >
                Jul 2024
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
              <div>
                <h3 className={`font-bold text-lg ${theme.textMain}`}>
                  GirlScript Summer of Code
                </h3>
                <p className={`text-sm mt-1 ${theme.textMuted}`}>
                  Active open-source contributor.
                </p>
              </div>
              <span
                className={`text-xs font-bold ${theme.textFaint} tracking-widest uppercase ${theme.pillBg} px-3 py-1 rounded-sm whitespace-nowrap`}
              >
                Aug 2024
              </span>
            </div>
          </div>
        </div>

        {/* --- FIXED CERTIFICATIONS SECTION --- */}
        <div
          className={`col-span-1 ${theme.panel} p-10 md:p-12 flex flex-col justify-center transition-colors duration-300`}
        >
          <div className="flex items-center gap-3 mb-8">
            <Award className={`w-6 h-6 ${theme.iconFaint}`} />
            <h2
              className={`text-2xl font-bold tracking-tight ${theme.textMain}`}
            >
              Certifications
            </h2>
          </div>
          <ul className={`space-y-5 text-sm font-medium ${theme.textList}`}>
            <li className="flex items-start gap-3">
              <span className={`mt-0.5 ${theme.iconFaint}`}>✦</span>
              <a href="https://www.hackerrank.com/certificates/378b3e424e99" className="hover:underline" target="_blank">HackerRank JavaScript (Intermediate)</a>
            </li>
            <li className="flex items-start gap-3">
              <span className={`mt-0.5 ${theme.iconFaint}`}>✦</span>
              <a href="https://www.hackerrank.com/certificates/f303135cd6f5" className="hover:underline" target="_blank">HackerRank CSS (Basic)</a>
            </li>
            <li className="flex items-start gap-3">
              <span className={`mt-0.5 ${theme.iconFaint}`}>✦</span>
              <a href="https://drive.google.com/file/d/1YaBTt1RGCowcc_JSiKex5kEKShcWUyx3/view" className="hover:underline" target="_blank">PW Skills Backend Dev</a>
            </li>
            <li className="flex items-start gap-3">
              <span className={`mt-0.5 ${theme.iconFaint}`}>✦</span>
              <a href="https://drive.google.com/file/d/18rblwhfHqGn_pGFmdp_8GR5KmwNkWmVG/view" className="hover:underline" target="_blank">Deloitte Job Simulation</a>
            </li>
            <li className="flex items-start gap-3">
              <span className={`mt-0.5 ${theme.iconFaint}`}>✦</span>
              <a href="https://drive.google.com/file/d/1WsfZ6UdTpJ6Bwf3X_Iu_9FuH5F7Ku8TA/view" className="hover:underline" target="_blank">AlgoZenith Frontend Dev</a>
            </li>
          </ul>
        </div>

        {/* --- EDUCATION --- */}
        <div
          className={`col-span-1 md:col-span-2 ${theme.panel} p-10 md:p-16 flex flex-col justify-center transition-colors duration-300`}
        >
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className={`w-6 h-6 ${theme.iconFaint}`} />
            <h2
              className={`text-2xl font-bold tracking-tight ${theme.textMain}`}
            >
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <h3 className={`font-bold text-lg ${theme.textMain}`}>
                B.Tech in ECE
              </h3>
              <p className={`text-sm mt-1 mb-3 ${theme.textMuted}`}>
                Aliah University, Kolkata
              </p>
              <div className="flex items-center gap-3 text-xs">
                <span
                  className={`font-bold px-2 py-0.5 rounded-sm transition-colors duration-300 ${theme.gradeBg}`}
                >
                  CGPA: 8.28
                </span>
                <span
                  className={`uppercase tracking-widest ${theme.textFaint}`}
                >
                  2023 - Present
                </span>
              </div>
            </div>
            <div>
              <h3 className={`font-bold text-lg ${theme.textMain}`}>
                Higher Secondary
              </h3>
              <p className={`text-sm mt-1 mb-3 ${theme.textMuted}`}>
                Hatgacha Haridas Vidhyapith
              </p>
              <div className="flex items-center gap-3 text-xs">
                <span
                  className={`font-bold px-2 py-0.5 rounded-sm transition-colors duration-300 ${theme.gradeBgSecondary}`}
                >
                  88.8%
                </span>
                <span
                  className={`uppercase tracking-widest ${theme.textFaint}`}
                >
                  2021 - 2023
                </span>
              </div>
            </div>
            <div>
              <h3 className={`font-bold text-lg ${theme.textMain}`}>
              Secondary
              </h3>
              <p className={`text-sm mt-1 mb-3 ${theme.textMuted}`}>
                Hatgacha Haridas Vidhyapith
              </p>
              <div className="flex items-center gap-3 text-xs">
                <span
                  className={`font-bold px-2 py-0.5 rounded-sm transition-colors duration-300 ${theme.gradeBgSecondary}`}
                >
                 90.29%
                </span>
                <span
                  className={`uppercase tracking-widest ${theme.textFaint}`}
                >
                  2015 - 2021
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* --- OUTRO CELL --- */}
        <div
          className={`col-span-1 p-10 md:p-16 flex flex-col justify-center items-center text-center transition-colors duration-300 ${theme.outroBg}`}
        >
          <h2 className="text-2xl font-bold tracking-tight mb-4">
            Let&apos;s Connect.
          </h2>
          <a
            href="mailto:therohitmondaltech@gmail.com"
            className={`font-bold py-3 px-8 rounded-sm hover:scale-105 transition-transform ${theme.outroBtn}`}
          >
            Email Me
          </a>
        </div>

        {/* --- FOOTER --- */}
      <footer
  className={`col-span-1 md:col-span-3 ${theme.panel} p-6 md:px-10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs font-semibold ${theme.textFaint} uppercase tracking-widest transition-colors duration-300`}
>
  <div>© {new Date().getFullYear()} Rohit Mondal</div>
  <div>
  Built with{" "}
  <a
    href="https://nextjs.org"
    target="_blank"
    className="underline font-bold hover:opacity-70"
  >
    Next.js
  </a>
</div>
</footer>
      </div>
    </div>
  );
};

export default App;
