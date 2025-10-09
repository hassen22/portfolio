import React from 'react';
import { motion } from 'framer-motion';
import { sectionContainer } from './AppSectionAnimations';
import { GraduationCap, Calendar } from 'lucide-react';
export function EducationSection() {
  const education = [{
    degree: 'Engineering Degree in Computer Science',
    institution: 'Higher National Engineering School of Tunis (ENSIT)',
    period: 'Sep 2018 – Jun 2021'
  }, {
    degree: 'Pre-Engineering Diploma',
    institution: 'Tunis Preparatory Engineering Institute (IPEIT)',
    period: 'Sep 2016 – Jun 2018'
  }];
  const languages = [{
    language: 'English',
    proficiency: 'Professional Proficiency (C1 IELTS)'
  }, {
    language: 'French',
    proficiency: 'Professional Proficiency'
  }, {
    language: 'German',
    proficiency: 'Beginner Proficiency'
  }];
  return <section id="education" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div variants={sectionContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-2">Education & Languages</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }}>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <GraduationCap className="h-6 w-6 mr-2 text-blue-500" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: index * 0.2
            }} className="bg-card rounded-lg shadow-lg p-6">
                  <h4 className="text-xl font-bold text-blue-500">
                    {edu.degree}
                  </h4>
                  <h5 className="text-lg font-medium mb-2">
                    {edu.institution}
                  </h5>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    {edu.period}
                  </div>
                </motion.div>)}
            </div>
          </motion.div>
          {/* Languages */}
          <motion.div initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }}>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="mr-2">🌐</span>
              Languages
            </h3>
            <div className="bg-card rounded-lg shadow-lg p-6">
              <div className="space-y-6">
                {languages.map((lang, index) => <motion.div key={index} initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.6,
                delay: index * 0.2
              }}>
                    <div className="flex justify-between mb-2">
                      <h4 className="font-medium">{lang.language}</h4>
                      <span className="text-blue-500 text-sm">
                        {lang.proficiency}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                      <div className="bg-blue-600 h-2.5 rounded-full" style={{
                    width: lang.language === 'English' || lang.language === 'French' ? '90%' : '30%'
                  }}></div>
                    </div>
                  </motion.div>)}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
}