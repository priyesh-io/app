import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { personalInfo } from '../mock';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="py-24 bg-white dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Heading */}
          <div className="text-center mb-16">
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4"
            >
              About Me
              <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-red-500 dark:from-indigo-400 dark:to-yellow-400 mx-auto mt-4 rounded-full"></div>
            </motion.h2>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-5 gap-12 items-center">
            {/* Image */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-2 flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-red-500 dark:from-indigo-400 dark:to-yellow-400 rounded-full blur-2xl opacity-30"></div>
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-blue-600 dark:border-indigo-400 shadow-2xl"
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-3 space-y-6"
            >
              {personalInfo.about.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-lg text-slate-600 dark:text-gray-400 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {/* Soft Skills */}
              <div className="pt-6">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-4">
                  Key Strengths
                </h3>
                <div className="flex flex-wrap gap-3">
                  {personalInfo.softSkills.map((skill, index) => (
                    <motion.span
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 bg-blue-100 dark:bg-indigo-900/30 text-blue-700 dark:text-indigo-300 rounded-full text-sm font-medium cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div className="pt-6">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-4">
                  Personal Interests
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {personalInfo.interests.map((interest, index) => {
                    const IconComponent = Icons[interest.icon];
                    return (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3 p-3 bg-gray-100 dark:bg-zinc-800 rounded-lg"
                      >
                        {IconComponent && <IconComponent size={20} className="text-blue-600 dark:text-indigo-400" />}
                        <span className="text-slate-700 dark:text-gray-300 text-sm">
                          {interest.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
