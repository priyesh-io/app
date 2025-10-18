import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from '../mock';

const Testimonials = () => {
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
    <section id="testimonials" className="py-24 bg-white dark:bg-zinc-900">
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
              What Others Say
              <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-red-500 dark:from-indigo-400 dark:to-yellow-400 mx-auto mt-4 rounded-full"></div>
            </motion.h2>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={cardVariants}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-zinc-700 relative"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 left-6">
                  <Quote size={32} className="text-blue-600 dark:text-indigo-400 opacity-20" />
                </div>

                {/* Content */}
                <div className="relative z-10 pt-8">
                  <p className="text-slate-600 dark:text-gray-400 italic mb-6 leading-relaxed">
                    "{testimonial.testimonial}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-zinc-700">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-gray-400">
                        {testimonial.role}
                      </p>
                      {testimonial.company && (
                        <p className="text-xs text-slate-500 dark:text-gray-500">
                          {testimonial.company}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
