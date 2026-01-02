import { Marquee } from "@/components/magicui/marquee";

export function SkillsSection() {
  const techStack1 = [
    {
      name: "Next.js",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    },
    {
      name: "TypeScript",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      name: "Tailwind CSS",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "PostgreSQL",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
    {
      name: "Supabase",
      iconUrl:
        "https://raw.githubusercontent.com/devicons/devicon/master/icons/supabase/supabase-original.svg",
    },
    {
      name: "Prisma",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
    },
  ];

  const techStack2 = [
    {
      name: "HTML",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "React",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "JavaScript",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "Python",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "MongoDB",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "Node.js",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Git",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
  ];

  return (
    <div className="relative max-w-[650px] mx-auto py-2">
      <div className="relative flex flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="[--duration:25s]">
          {techStack1.map((tech, index) => (
            <div key={index} className="flex items-center gap-3 text-sm">
              {tech.iconUrl && (
                <img
                  src={tech.iconUrl}
                  alt={tech.name}
                  className="h-6 w-6 rounded-md object-contain"
                />
              )}
              <p>{tech.name}</p>
            </div>
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover className="[--duration:30s] mt-1">
          {techStack2.map((tech, index) => (
            <div key={index} className="flex items-center gap-3 text-sm">
              {tech.iconUrl && (
                <img
                  src={tech.iconUrl}
                  alt={tech.name}
                  className="h-6 w-6 rounded-md object-contain"
                />
              )}
              <p>{tech.name}</p>
            </div>
          ))}
        </Marquee>

        {/* gradient fade on edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[var(--bgColor)]"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[var(--bgColor)]"></div>
      </div>
    </div>
  );
}
