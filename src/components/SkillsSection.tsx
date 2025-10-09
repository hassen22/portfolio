import { Marquee } from "@/components/magicui/marquee";

export function SkillsSection() {
  const techStack1 = [
    {
      name: "Next.js",
      iconUrl:
        "https://res.cloudinary.com/dbb7pkwdv/image/upload/v1749764539/nextjs_gyqxdo.png",
    },
    {
      name: "TypeScript",
      iconUrl:
        "data:image/png;base64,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",
    },
    { name: "Tailwind CSS" },
    {
      name: "PostgreSQL",
      iconUrl:
        "https://res.cloudinary.com/dbb7pkwdv/image/upload/v1749763871/psotgresql_ggzxtu.png",
    },
    {
      name: "Supabase",
      iconUrl:
        "https://res.cloudinary.com/dbb7pkwdv/image/upload/v1749763871/supabase_eban6b.png",
    },
    {
      name: "shadCn",
      iconUrl:
        "https://res.cloudinary.com/dbb7pkwdv/image/upload/v1749765234/shadcn_xvjz01.png",
    },
    { name: "CI/CD" },
  ];

  const techStack2 = [
    { name: "HTML" },
    { name: "CSS" },
    {
      name: "React",
      iconUrl:
      "https://res.cloudinary.com/dbb7pkwdv/image/upload/v1749763871/react_fxopt7.png",
    },
    { name: "JavaScript" },
    {
      name: "Python",
      iconUrl:
      "https://res.cloudinary.com/dbb7pkwdv/image/upload/v1749763871/python_gtxoax.webp",
    },
    {
      name: "MongoDB",
      iconUrl:
      "https://res.cloudinary.com/dbb7pkwdv/image/upload/v1749763870/mongodb_msjbae.svg",
    },
    { name: "Node.js" },
    {
      name: "Git",
      iconUrl:
        "https://res.cloudinary.com/dbb7pkwdv/image/upload/v1749764943/gitlogo_ozinof.png",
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
