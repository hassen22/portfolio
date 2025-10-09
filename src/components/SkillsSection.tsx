import { motion } from "framer-motion";
export function SkillsSection() {
  const TechLogos = [
    "/react.png",
    "ts.png",
    "nodejs.png",
    "nextjs.png",
    "js.png",
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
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
          }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-2">Skills</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </motion.div>
        <motion.div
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
          }}
          className="bg-card rounded-lg shadow-lg p-6"
        >
          <div className="flex flex-wrap gap-6 items-center justify-center">
            {TechLogos.map((logo, index) => (
              <div
                key={index}
                className="w-16 h-16 flex items-center justify-center bg-background rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <img
                  src={logo}
                  alt="Tech Logo"
                  className="max-h-10 max-w-10 object-contain"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
