import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../mock';

const Experience = () => {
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
    <section id="experience" className="py-24 bg-gray-50 dark:bg-zinc-800">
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
              Experience & Education
              <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-red-500 dark:from-indigo-400 dark:to-yellow-400 mx-auto mt-4 rounded-full"></div>
            </motion.h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-600 dark:bg-indigo-400 transform md:-translate-x-1/2"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {experience.map((item, index) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:flex-row`}
                >
                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-12 h-12 bg-blue-600 dark:bg-indigo-400 rounded-full flex items-center justify-center text-2xl z-10 shadow-lg ${
                      index % 2 === 0 ? 'md:translate-x-[-50%]' : 'md:translate-x-[-50%]'
                    }`}
                  >
                    {item.logo}
                  </div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`w-full md:w-[calc(50%-3rem)] bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-zinc-700 ml-16 md:ml-0 ${
                      index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-sm text-blue-600 dark:text-indigo-400 font-semibold mb-2">
                        {item.date}
                      </span>
                      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">
                        {item.company}
                      </h3>
                      <h4 className="text-lg text-slate-600 dark:text-gray-400 mb-4">
                        {item.role}
                      </h4>
                      <ul className="space-y-2">
                        {item.description.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="text-slate-600 dark:text-gray-400 text-sm flex items-start"
                          >
                            <span className="text-blue-600 dark:text-indigo-400 mr-2">•</span>
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
