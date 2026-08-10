import { motion } from "framer-motion";
import { ChevronDown, Mail } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { SkillsSection } from "@/components/SkillsSection";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xl md:text-2xl font-medium mb-2">Hi, I'm</h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
              Hassen Mejri
            </h1>
            <h2 className="text-xl md:text-3xl font-medium text-blue-500 mb-8 min-h-[2.5rem]">
              <TypeAnimation
                sequence={[
                  "Senior Software Engineer",
                  2000,
                  "TypeScript Expert",
                  2000,
                  "Full-Stack Developer",
                  2000,
                  "Open Source Contributor",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </h2>
            <div className="flex items-center justify-center gap-2 mb-8">
              <a
                href="mailto:hassen.mejri7@outlook.com"
                className="hover:text-blue-500 transition-colors flex items-center gap-2"
              >
                <Mail className="h-5 w-5 text-blue-500" />
                hassen.mejri7@outlook.com
              </a>
            </div>
            <div className="mb-8">
              <SkillsSection />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <a
                href="#contact"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors duration-300"
              >
                Contact Me
              </a>
              <a
                href="#projects"
                className="px-8 py-3 bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500/10 rounded-md transition-colors duration-300"
              >
                View Projects
              </a>
              <a
                href="/blog"
                className="px-8 py-3 bg-transparent border border-gray-500 text-gray-300 hover:bg-gray-500/10 rounded-md transition-colors duration-300"
              >
                Read Blog
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ChevronDown className="h-6 w-6 text-muted-foreground" />
      </motion.div>
    </section>
  );
}
