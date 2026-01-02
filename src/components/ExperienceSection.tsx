import { motion } from "framer-motion";
import { sectionContainer } from "./AppSectionAnimations";
import { Briefcase } from "lucide-react";
export function ExperienceSection() {
  const experiences = [
    {
      title: "Senior Software Engineer",
      company: "Medius",
      responsibilities: [
        "Contributing to Medius' large-scale financial SaaS products used by enterprise customers.",
        "Designing and implementing complex frontend features with a strong focus on performance.",
        "Collaborating closely with backend engineers, product managers, and designers to deliver high-quality releases.",
        "Driving technical discussions, reviewing code, and promoting best practices across the frontend codebase.",
      ],
    },
    {
      title: "Software Engineer",
      company: "Cognira",
      location: "Tunis, Tunisia",
      responsibilities: [
        "Led wholesale sales platform development.",
        "Owned React + TS architecture and shipped reusable components.",
        "Migrated UI internal JS library and cut load time by 40%.",
        "Raised tests to 80%+ coverage.",
        "Mentored engineers and drove UI/UX consistency.",
      ],
    },
    {
      title: "Software Engineer Intern",
      company: "Linedata",
      location: "Tunis, Tunisia",
      responsibilities: [
        "Built CI platform (MERN + Jenkins) and cut QA setup time by 50%.",
      ],
    },
    {
      title: "Software Engineer Intern",
      company: "Confledis",
      location: "Remote (Paris, France)",
      responsibilities: [
        "Migrated React app to TypeScript and improved type safety.",
      ],
    },
  ];
  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          variants={sectionContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-2">Work Experience</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </motion.div>
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 h-full w-1 bg-blue-200 dark:bg-blue-900"></div>
          {/* Experience cards */}
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 50,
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
                delay: index * 0.2,
              }}
              className={`relative mb-12 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:ml-auto" : "md:pl-12"
                }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-0 ${index % 2 === 0 ? "md:-left-4 left-4" : "md:-right-4 left-4"
                  } w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center z-10`}
              >
                <Briefcase className="h-4 w-4 text-white" />
              </div>
              {/* Card */}
              <div className="ml-12 md:ml-0 bg-card rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-blue-500">{exp.title}</h3>
                <h4 className="text-lg font-medium mb-2">{exp.company}</h4>
                <div className="flex items-center mb-4 text-sm text-muted-foreground">
                  <span className="mr-4">{exp.location}</span>
                </div>
                {/*  Responsibilities */}
                <h5 className="font-semibold mb-2">Key Responsibilities:</h5>
                {exp.responsibilities.length === 1 ? (
                  <p className="text-muted-foreground">
                    {exp.responsibilities[0]}
                  </p>
                ) : (
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
