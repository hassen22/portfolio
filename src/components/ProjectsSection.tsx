import { useState } from "react";
import { motion } from "framer-motion";
import { sectionContainer } from "./AppSectionAnimations";
import { ExternalLink, Github, Lock } from "lucide-react";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  isPrivate?: boolean;
  category: "Full-Stack" | "Frontend" | "AI / Tools";
};

const projects: Project[] = [
  {
    title: "BunnyLync",
    description: "Link-in-bio and digital storefront platform enabling businesses to showcase products and services.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Prisma", "PostgreSQL"],
    imageUrl: "/bunnylync.png",
    liveUrl: "https://bunnylync.com",
    category: "Full-Stack",
  },
  {
    title: "fantasytpl",
    description: "Fantasy football app for the Tunisian Premier League",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Prisma", "PostgreSQL"],
    imageUrl: "/fantasytpl.jpg",
    isPrivate: true,
    category: "Full-Stack",
  },
  {
    title: "devix",
    description: "Currency rate comparison app for Tunisian banks",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Prisma", "PostgreSQL"],
    imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=2670&auto=format&fit=crop",
    liveUrl: "https://devix-tau.vercel.app/en",
    githubUrl: "https://gitlab.com/hassen_mejri/devix",
    category: "Full-Stack",
  },
  {
    title: "Popolare Pizza",
    description: "Platform for a local pizza restaurant",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    imageUrl: "/popolare_pizza.png",
    liveUrl: "https://pizza-popolare.vercel.app/",
    githubUrl: "https://gitlab.com/hassen_mejri/pizza_popolare",
    category: "Frontend",
  },
  {
    title: "Studio 44",
    description: "Website for a local pilates studio",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    imageUrl: "/studio44.png",
    liveUrl: "https://pilate44.vercel.app/",
    githubUrl: "https://gitlab.com/hassen_mejri/pilate44",
    category: "Frontend",
  },
  {
    title: "Interactive Kanban Board",
    description: "Feature-rich Kanban board with drag-and-drop, task priorities, search, dark mode and dynamic columns.",
    technologies: ["Vite", "React", "TypeScript", "Tailwind CSS", "Zustand", "Dnd-kit"],
    imageUrl: "/kanban-preview.png",
    liveUrl: "https://kanban-board-d68.pages.dev",
    githubUrl: "https://github.com/hassenmejri/kanban-board",
    category: "Frontend",
  },
  {
    title: "TypeScript AI Chat",
    description: "AI-powered chatbot that answers TypeScript and frontend engineering questions, powered by Cloudflare Workers AI (Llama 3.1).",
    technologies: ["Vite", "React", "TypeScript", "Cloudflare Workers", "Llama 3.1", "React Markdown"],
    imageUrl: "/ai-chat-preview.png",
    liveUrl: "https://ai-chat-interface-9z1.pages.dev",
    githubUrl: "https://github.com/hassenmejri/ai-chat-interface",
    category: "AI / Tools",
  },
  {
    title: "BT — Browser Terminal",
    description: "A CLI-style developer tool for inspecting and managing browser storage APIs: cookies, localStorage, and sessionStorage.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    imageUrl: "/bt-preview.png",
    liveUrl: "https://bt-7w0.pages.dev",
    category: "AI / Tools",
  },
  {
    title: "React Task App",
    description: "A React task management application showcasing component architecture and state management.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    imageUrl: "/react-task-app-preview.png",
    liveUrl: "https://react-task-app.pages.dev",
    category: "Frontend",
  },
  {
    title: "Car Showcase",
    description: "A dynamic car browsing and showcase application with filtering and search.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    imageUrl: "/car-showcase-preview.png",
    liveUrl: "https://car-showcase-518.pages.dev",
    category: "Frontend",
  },
  {
    title: "Production Dashboard",
    description: "A real-time production monitoring dashboard with metrics, charts, and alerts.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    imageUrl: "/production-dashboard-preview.png",
    liveUrl: "https://production-dashboard-3b0.pages.dev",
    category: "Frontend",
  },
];

const CATEGORIES = ["All", "Full-Stack", "Frontend", "AI / Tools"] as const;
type Category = typeof CATEGORIES[number];

export function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>("All");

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
          <h2 className="text-3xl font-bold mb-2">Projects</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each demonstrates different skills and technologies.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "border-blue-500/40 text-blue-400 hover:border-blue-500 hover:bg-blue-500/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative rounded-xl overflow-hidden shadow-lg border border-white/5 flex flex-col"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="h-52 overflow-hidden flex items-center justify-center bg-black relative">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 ease-in-out"
                  style={{ transform: hoveredProject === index ? "scale(1.05)" : "scale(1)" }}
                />
                {/* Live badge */}
                {project.liveUrl && (
                  <span className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 bg-green-500/20 border border-green-500/40 text-green-400 rounded-full text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                    Live
                  </span>
                )}
                {/* Private badge */}
                {project.isPrivate && (
                  <span className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-gray-800/80 border border-gray-600 text-gray-400 rounded-full text-xs font-medium">
                    <Lock className="h-3 w-3" />
                    Private
                  </span>
                )}
                {/* Category badge */}
                <span className="absolute bottom-3 right-3 px-2 py-1 bg-blue-600/30 border border-blue-500/30 text-blue-300 rounded-full text-xs">
                  {project.category}
                </span>
              </div>

              {/* Project Info */}
              <div className="bg-black/70 backdrop-blur-sm p-5 flex flex-col gap-3 flex-1">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-blue-500/10 text-blue-300 rounded text-xs border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links — always visible */}
                <div className="flex gap-4 mt-auto pt-3 border-t border-white/10">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-white hover:text-blue-400 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                  {project.isPrivate ? (
                    <span className="flex items-center gap-1.5 text-sm text-gray-500 cursor-not-allowed">
                      <Lock className="h-4 w-4" />
                      Private Repo
                    </span>
                  ) : project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-white hover:text-blue-400 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      Source Code
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
