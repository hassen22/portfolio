import { motion } from "framer-motion";
import { sectionContainer } from "./AppSectionAnimations";
import { MapPin, Mail, Linkedin, FileText } from "lucide-react";
export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          variants={sectionContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-2">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Profile Image */}
          <motion.div
            className="md:col-span-4 flex justify-center"
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-blue-500/30">
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 opacity-70"></div>
              {/* Placeholder for profile image */}
              <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold">
                HM
              </div>
            </div>
          </motion.div>
          {/* Bio */}
          <motion.div
            className="md:col-span-8"
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            <h3 className="text-2xl font-bold mb-4">Software Engineer</h3>
            <p className="text-muted-foreground mb-6">
              I build scalable products with React and TypeScript. Focused on
              performance, quality, and clean UX.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* <div className="flex items-center">
                <MapPin className="h-5 w-5 text-blue-500 mr-2" />
                <span>Berlin, Germany</span>
              </div> */}
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-500 mr-2" />
                <a
                  href="mailto:hassen.mejri7@outlook.com"
                  className="hover:text-blue-500 transition-colors"
                >
                  hassen.mejri7@outlook.com
                </a>
              </div>
              <div className="flex items-center">
                <Linkedin className="h-5 w-5 text-blue-500 mr-2" />
                <a
                  href="https://www.linkedin.com/in/hassen-mejri22"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  linkedin.com/in/hassen-mejri22
                </a>
              </div>
              <div className="flex items-center">
                <FileText className="h-5 w-5 text-blue-500 mr-2" />
                <a
                  href="https://medium.com/@hassenmejri7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  medium.com/@hassenmejri7
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
