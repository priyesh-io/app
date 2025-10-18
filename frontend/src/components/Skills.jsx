import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { skills } from '../mock';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="skills" className="py-24 bg-gray-50 dark:bg-zinc-800">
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
              variants={cardVariants}
              className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4"
            >
              Technical Skills
              <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-red-500 dark:from-indigo-400 dark:to-yellow-400 mx-auto mt-4 rounded-full"></div>
            </motion.h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((category, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white dark:bg-zinc-900 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-zinc-700"
              >
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.technologies.map((tech, techIndex) => {
                    const IconComponent = Icons[tech.icon];
                    return (
                      <motion.div
                        key={techIndex}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-zinc-800 rounded-lg group cursor-default"
                      >
                        {IconComponent && (
                          <IconComponent 
                            size={24} 
                            className="text-blue-600 dark:text-indigo-400 group-hover:scale-110 transition-transform" 
                          />
                        )}
                        <span className="text-slate-700 dark:text-gray-300 font-medium">
                          {tech.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
