import { useState } from "react";
import { motion } from "framer-motion";
import { sectionContainer } from "./AppSectionAnimations";
import { ExternalLink, Github } from "lucide-react";
export function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const projects = [
    {
      title: "BunnyLync",
      description: "Link-in-bio and digital storefront platform enabling businesses to showcase products and services.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn/ui",
        "Prisma",
        "PostgreSQL",
      ],
      imageUrl: "/bunnylync.png",
      liveUrl: "https://bunnylync.com",
    },
    {
      title: "fantasytpl",
      description: "Fantasy football app for Tunisian league",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn/ui",
        "Prisma",
        "PostgreSQL",
      ],

      imageUrl: "/fantasytpl.jpg",
    },
    {
      title: "devix",
      description: "Currency rate comparison app for Tunisian banks",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn/ui",
        "Prisma",
        "PostgreSQL",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=2670&auto=format&fit=crop",
      liveUrl: "https://devix-tau.vercel.app/en",
      githubUrl: "https://gitlab.com/hassen_mejri/devix",
    },
    {
      title: "Popolare Pizza",
      description: "Platform for a local pizza restaurant",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
      imageUrl: "/popolare_pizza.png",
      liveUrl: "https://pizza-popolare.vercel.app/",
      githubUrl: "https://gitlab.com/hassen_mejri/pizza_popolare",
    },
    {
      title: "Studio 44",
      description: "Website for a local pilates studio",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
      imageUrl: "/studio44.png",
      liveUrl: "https://pilate44.vercel.app/",
      githubUrl: "https://gitlab.com/hassen_mejri/pilate44",
    },
  ];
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
            Here are some of the projects I've worked on. Each demonstrates
            different skills and technologies.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="relative rounded-lg overflow-hidden shadow-lg"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="h-64 overflow-hidden flex items-center justify-center bg-black">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 ease-in-out"
                  style={{
                    transform:
                      hoveredProject === index ? "scale(1.05)" : "scale(1)",
                  }}
                />
              </div>
              {/* Project Info Overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex flex-col justify-end"
                style={{
                  opacity: hoveredProject === index ? 1 : 0.9,
                  transition: "opacity 0.3s ease-in-out",
                }}
              >
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-md text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-white hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-white hover:text-blue-400 transition-colors"
                  >
                    <Github className="h-4 w-4 mr-1" />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
