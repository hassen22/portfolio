import { useState } from "react";
import { motion } from "framer-motion";
import { sectionContainer } from "./AppSectionAnimations";
import { ExternalLink, Github, Lock, Code2, Store, UserCheck, LayoutDashboard } from "lucide-react";

type SubDemo = {
  title: string;
  url: string;
  imageUrl: string;
};

type Project = {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  isPrivate?: boolean;
  category: "Full-Stack" | "Frontend" | "AI / Tools";
  subDemos?: SubDemo[];
};

const projects: Project[] = [
  {
    title: "Vtrina",
    description: "All-in-one digital commerce, service booking, and storefront platform for local businesses, shops, and creators. Features catalog management, order processing with anti-tamper security, appointment scheduling, RBAC team permissions, and 21 customizable theme presets.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Cloudflare D1 SQL", "R2 Storage", "Hono"],
    imageUrl: "/vtrina.png",
    liveUrl: "https://vtrina-ui.pages.dev",
    category: "Full-Stack",
    subDemos: [
      {
        title: "Phone Store Profile",
        url: "https://vtrina-ui.pages.dev/phonestore",
        imageUrl: "/phonestore.png",
      },
      {
        title: "Coach & Booking Profile",
        url: "https://vtrina-ui.pages.dev/coach",
        imageUrl: "/coach.png",
      },
    ],
  },
  {
    title: "Fastbus",
    description: "Designed a scalable bus ticket booking system handling concurrent reservations in Tunisia using Redis-based distributed locking (TTL) to guarantee data consistency and zero double-bookings under peak traffic.",
    technologies: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Redis"],
    imageUrl: "/fastbus.png",
    liveUrl: "https://fastbus.tn",
    category: "Full-Stack",
  },
  {
    title: "TypeScript AI Chat",
    description: "AI-powered chatbot that answers TypeScript and frontend engineering questions, powered by Cloudflare Workers AI (Llama 3.1 streaming).",
    technologies: ["Vite", "React", "TypeScript", "Cloudflare Workers", "Llama 3.1", "React Markdown"],
    imageUrl: "/ai-chat-preview.png",
    liveUrl: "https://ai-chat-interface-9z1.pages.dev",
    githubUrl: "https://github.com/hassen22/ai-chat-interface",
    category: "AI / Tools",
  },
  {
    title: "BT — Browser Terminal",
    description: "A CLI-style developer tool for inspecting and managing browser storage APIs: cookies, localStorage, and sessionStorage.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    imageUrl: "/bt-preview.png",
    liveUrl: "https://bt-7w0.pages.dev",
    githubUrl: "https://github.com/hassen22/bt",
    category: "AI / Tools",
  },
  {
    title: "Interactive Kanban Board",
    description: "Feature-rich Kanban board with drag-and-drop, task priorities, search, dark mode and dynamic columns.",
    technologies: ["Vite", "React", "TypeScript", "Tailwind CSS", "Zustand", "Dnd-kit"],
    imageUrl: "/kanban-preview.png",
    liveUrl: "https://kanban-board-d68.pages.dev",
    githubUrl: "https://github.com/hassen22/kanban-board",
    category: "Frontend",
  },
  {
    title: "devix",
    description: "Currency rate comparison app for Tunisian banks with live rate tracking and historical analysis.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Prisma", "PostgreSQL"],
    imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=2670&auto=format&fit=crop",
    liveUrl: "https://devix-tau.vercel.app/en",
    githubUrl: "https://github.com/hassen22/devise",
    category: "Full-Stack",
  },
  {
    title: "Production Dashboard",
    description: "A real-time production monitoring dashboard with OEE metrics, velocity charts, and industrial alerts.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
    imageUrl: "/production-dashboard-preview.png",
    liveUrl: "https://production-dashboard-3b0.pages.dev",
    githubUrl: "https://github.com/hassen22/oee_dashboard",
    category: "Frontend",
  },
  {
    title: "Car Showcase",
    description: "A dynamic car browsing and showcase application with interactive search and specs filtering.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    imageUrl: "/car-showcase-preview.png",
    liveUrl: "https://car-showcase-518.pages.dev",
    githubUrl: "https://github.com/hassen22/auto1",
    category: "Frontend",
  },
  {
    title: "fantasytpl",
    description: "Fantasy football app for the Tunisian Premier League with squad picking and league leaderboards.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Prisma", "PostgreSQL"],
    imageUrl: "/fantasytpl.jpg",
    isPrivate: true,
    category: "Full-Stack",
  },
  {
    title: "Popolare Pizza",
    description: "Digital order menu and website platform for a local pizza restaurant.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    imageUrl: "/popolare_pizza.png",
    liveUrl: "https://pizza-popolare.vercel.app/",
    githubUrl: "https://gitlab.com/hassen_mejri/pizza_popolare",
    category: "Frontend",
  },
  {
    title: "Studio 44",
    description: "Modern web application for a boutique pilates studio with session booking and studio schedule.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    imageUrl: "/studio44.png",
    liveUrl: "https://pilate44.vercel.app/",
    githubUrl: "https://gitlab.com/hassen_mejri/pilate44",
    category: "Frontend",
  },
];

const CATEGORIES = ["All", "Full-Stack", "Frontend", "AI / Tools"] as const;
type Category = typeof CATEGORIES[number];

export function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (title: string) => {
    setFailedImages((prev) => ({ ...prev, [title]: true }));
  };

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          variants={sectionContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-2">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-sm">
            A collection of web applications, full-stack tools, and AI assistants built with modern engineering standards.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20"
                    : "border-blue-500/40 text-blue-400 hover:border-blue-500 hover:bg-blue-500/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project, index) => {
            const isVtrina = project.title === "Vtrina";

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`relative rounded-xl overflow-hidden shadow-xl border backdrop-blur-md flex flex-col transition-colors ${
                  isVtrina
                    ? "md:col-span-2 border-blue-500/40 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950/40 ring-1 ring-blue-500/20"
                    : "border-blue-500/10 bg-slate-900/60 hover:border-blue-500/40"
                }`}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Project Image Container */}
                <div
                  className={`overflow-hidden flex items-center justify-center bg-slate-950 relative border-b border-white/5 ${
                    isVtrina ? "h-64 sm:h-80" : "h-56"
                  }`}
                >
                  {!failedImages[project.title] ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      onError={() => handleImageError(project.title)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
                      style={{ transform: hoveredProject === index ? "scale(1.04)" : "scale(1)" }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-blue-950 p-6 text-center">
                      <Code2 className="h-12 w-12 text-blue-400 mb-2 opacity-80" />
                      <span className="text-lg font-bold text-white">{project.title}</span>
                      <span className="text-xs text-blue-300 mt-1">{project.category}</span>
                    </div>
                  )}

                  {/* Live badge */}
                  {project.liveUrl && (
                    <span className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-full text-xs font-semibold backdrop-blur-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      Live App
                    </span>
                  )}
                  {/* Private badge */}
                  {project.isPrivate && (
                    <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 bg-slate-800/90 border border-slate-600 text-slate-300 rounded-full text-xs font-semibold backdrop-blur-md">
                      <Lock className="h-3 w-3" />
                      Private Repo
                    </span>
                  )}
                  {/* Category badge */}
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-blue-600/40 border border-blue-400/30 text-blue-200 rounded-full text-xs font-medium backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Project Info */}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    {isVtrina && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        Flagship Platform
                      </span>
                    )}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 my-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-blue-500/10 text-blue-300 rounded-md text-xs font-medium border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Sub Demos for Vtrina (Phone Store & Coach Profiles) */}
                  {project.subDemos && (
                    <div className="my-5 pt-5 border-t border-slate-800/80">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                          <Store className="h-4 w-4" />
                          Predefined Public Storefront Profile Demos:
                        </h4>
                        <span className="text-[11px] text-slate-400">Click to explore live demo store</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {project.subDemos.map((demo) => (
                          <a
                            key={demo.title}
                            href={demo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col rounded-xl border border-slate-800 bg-slate-950/80 overflow-hidden hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 p-3"
                          >
                            {/* Generous Screenshot Container */}
                            <div className="h-56 sm:h-64 lg:h-72 w-full overflow-hidden rounded-lg mb-3 bg-black relative border border-white/5">
                              <img
                                src={demo.imageUrl}
                                alt={demo.title}
                                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                              />
                              <span className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2.5 py-1 bg-slate-900/90 border border-slate-700 text-emerald-400 rounded-full text-[11px] font-semibold backdrop-blur-md">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                Store Profile
                              </span>
                            </div>

                            <div className="flex items-center justify-between px-1 py-1">
                              <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                                {demo.title}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 group-hover:underline">
                                Explore Store <ExternalLink className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Primary Links */}
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/10">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-md shadow-blue-600/20"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        {isVtrina ? "Open Vtrina Dashboard" : "Visit Live App"}
                      </a>
                    )}
                    {project.isPrivate ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 cursor-not-allowed">
                        <Lock className="h-3.5 w-3.5" />
                        Private Repository
                      </span>
                    ) : project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors ml-auto"
                      >
                        <Github className="h-4 w-4 text-slate-400" />
                        View Code
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
