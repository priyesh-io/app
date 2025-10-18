import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Instagram, Send, Copy, Check } from 'lucide-react';
import { personalInfo } from '../mock';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
      toast({
        title: 'Message Sent!',
        description: 'Thank you for reaching out. I\'ll get back to you soon!',
      });
    }, 1500);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: 'Email Copied!',
      description: 'Email address copied to clipboard.',
    });
  };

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const socialLinks = [
    { icon: Linkedin, url: personalInfo.linkedin, color: 'hover:bg-blue-600', name: 'LinkedIn' },
    { icon: Github, url: personalInfo.github, color: 'hover:bg-slate-800 dark:hover:bg-white dark:hover:text-slate-800', name: 'GitHub' },
    { icon: Mail, url: `mailto:${personalInfo.email}`, color: 'hover:bg-red-500', name: 'Email' },
    { icon: Twitter, url: personalInfo.twitter, color: 'hover:bg-blue-400', name: 'Twitter' },
    { icon: Instagram, url: personalInfo.instagram, color: 'hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500', name: 'Instagram' }
  ];

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-zinc-800">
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
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-blue-600 to-red-500 dark:from-indigo-400 dark:to-yellow-400 bg-clip-text text-transparent">
                Let's Work Together
              </span>
              <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-red-500 dark:from-indigo-400 dark:to-yellow-400 mx-auto mt-4 rounded-full"></div>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-600 dark:text-gray-400 mt-4"
            >
              I'm always open to new opportunities and collaborations
            </motion.p>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-gray-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-indigo-400 text-slate-700 dark:text-gray-300 transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-gray-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-indigo-400 text-slate-700 dark:text-gray-300 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border-2 border-gray-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:border-blue-600 dark:focus:border-indigo-400 text-slate-700 dark:text-gray-300 transition-colors resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 dark:bg-indigo-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-indigo-600 transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
                  Connect With Me
                </h3>
                <div className="space-y-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, x: 10 }}
                        className={`flex items-center gap-4 p-4 bg-white dark:bg-zinc-900 rounded-lg border border-gray-200 dark:border-zinc-700 hover:text-white transition-all group ${social.color}`}
                      >
                        <div className="w-12 h-12 flex items-center justify-center bg-gray-100 dark:bg-zinc-800 rounded-full group-hover:bg-white/20 transition-colors">
                          <Icon size={24} className="text-slate-700 dark:text-gray-300 group-hover:text-white" />
                        </div>
                        <span className="font-semibold text-slate-700 dark:text-gray-300 group-hover:text-white">
                          {social.icon.name.replace('Lucide', '')}
                        </span>
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* Email Copy */}
              <div className="p-6 bg-blue-50 dark:bg-indigo-900/20 rounded-lg border border-blue-200 dark:border-indigo-700">
                <p className="text-sm text-slate-600 dark:text-gray-400 mb-2">
                  Or email me directly:
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 dark:text-indigo-400 font-semibold">
                    {personalInfo.email}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={copyEmail}
                    className="p-2 bg-blue-600 dark:bg-indigo-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-indigo-600 transition-colors"
                    aria-label="Copy email"
                  >
                    {copied ? <Check size={20} /> : <Copy size={20} />}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
