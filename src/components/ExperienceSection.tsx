import { useState } from "react";
import { motion } from "framer-motion";
import { sectionContainer } from "./AppSectionAnimations";
import { Calendar, MapPin, ChevronRight, TrendingUp } from "lucide-react";

type Experience = {
  title: string;
  company: string;
  period: string;
  location: string;
  metrics?: string;
  tech: string[];
  responsibilities: string[];
};

export function ExperienceSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const experiences: Experience[] = [
    {
      title: "Senior Software Engineer",
      company: "Medius",
      period: "2024 — Present",
      location: "Tunis, Tunisia",
      metrics: "Enterprise Financial SaaS Scale",
      tech: ["React", "TypeScript", "Next.js", "Redux Toolkit", "Performance Tuning"],
      responsibilities: [
        "Contributing to Medius' large-scale financial SaaS products used by global enterprise accounts.",
        "Designing and building complex, high-throughput frontend modules with a strict emphasis on runtime performance and accessibility.",
        "Collaborating closely with cross-functional backend engineers, product managers, and UI/UX designers to deliver robust features.",
        "Driving technical discussions, conducting architecture reviews, and mentoring frontend team members."
      ],
    },
    {
      title: "Software Engineer",
      company: "Cognira",
      period: "2022 — 2024",
      location: "Tunis, Tunisia",
      metrics: "Cut UI load times by 40% & achieved 80%+ test coverage",
      tech: ["React", "TypeScript", "Jest", "React Testing Library", "CI/CD"],
      responsibilities: [
        "Led wholesale sales platform frontend development from initial prototype to production.",
        "Architected reusable component design system leveraging React + TypeScript.",
        "Refactored legacy internal JS component library, boosting UI rendering performance and cutting load times by 40%.",
        "Increased test coverage from <30% to over 80% with unit and integration testing pipelines.",
        "Mentored junior engineers and drove front-end UI/UX design pattern consistency."
      ],
    },
    {
      title: "Software Engineer Intern",
      company: "Linedata",
      period: "2021 (6 months)",
      location: "Tunis, Tunisia",
      metrics: "Cut QA setup time by 50%",
      tech: ["MongoDB", "Express", "React", "Node.js", "Jenkins"],
      responsibilities: [
        "Architected and deployed an automated CI test platform using the MERN stack integrated with Jenkins.",
        "Reduced QA environment provisioning and test execution setup time by 50%."
      ],
    },
    {
      title: "Software Engineer Intern",
      company: "Confledis",
      period: "2020 (3 months)",
      location: "Remote (Paris, France)",
      metrics: "Full TypeScript Migration",
      tech: ["React", "TypeScript", "JavaScript"],
      responsibilities: [
        "Migrated core React single-page application codebase from JavaScript to strict TypeScript.",
        "Eliminated runtime type exceptions and improved developer onboarding DX."
      ],
    },
  ];

  return (
    <section id="experience" className="py-16 sm:py-20 bg-slate-950/40 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          variants={sectionContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">Professional Experience</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-xs sm:text-sm px-2">
            Track record of engineering enterprise software, optimizing UI performance, and shipping scalable products.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto px-2 sm:px-0">
          {/* Vertical timeline line */}
          <div className="absolute left-4 sm:left-6 md:left-1/2 transform md:-translate-x-1/2 top-0 h-full w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-slate-800"></div>

          {/* Experience cards */}
          {experiences.map((exp, index) => {
            const isExpanded = expandedIndex === index;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative mb-8 sm:mb-12 pl-6 sm:pl-8 md:pl-0 md:w-1/2 ${
                  isEven ? "md:pr-10 md:mr-auto" : "md:pl-10 md:ml-auto"
                }`}
              >
                {/* Card Container */}
                <div
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  className={`rounded-xl bg-slate-900/80 border transition-all duration-300 cursor-pointer p-4 sm:p-6 shadow-xl backdrop-blur-md ${
                    isExpanded
                      ? "border-blue-500/60 shadow-blue-500/10 ring-1 ring-blue-500/30"
                      : "border-slate-800 hover:border-blue-500/30 hover:bg-slate-900"
                  }`}
                >
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                        {exp.title}
                      </h3>
                      <h4 className="text-sm sm:text-base font-semibold text-blue-400 mt-0.5">
                        {exp.company}
                      </h4>
                    </div>
                    <span className="self-start inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20 whitespace-nowrap">
                      <Calendar className="h-3 w-3" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Location & Impact Badge */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      {exp.location}
                    </span>
                    {exp.metrics && (
                      <span className="flex items-center gap-1 text-emerald-400 font-medium">
                        <TrendingUp className="h-3.5 w-3.5" />
                        {exp.metrics}
                      </span>
                    )}
                  </div>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Responsibilities */}
                  <div className="space-y-2 border-t border-slate-800 pt-3 sm:pt-4">
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                      {(isExpanded ? exp.responsibilities : exp.responsibilities.slice(0, 2)).map(
                        (resp, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed">
                            <span className="text-blue-400 mt-0.5">▸</span>
                            <span>{resp}</span>
                          </li>
                        )
                      )}
                    </ul>
                    {!isExpanded && exp.responsibilities.length > 2 && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 mt-2 hover:underline">
                        Show more details <ChevronRight className="h-3 w-3" />
                      </span>
                    )}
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
