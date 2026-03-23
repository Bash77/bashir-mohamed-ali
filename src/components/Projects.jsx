import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { FolderGit2, ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Featured Projects</h2>
            <div className="ml-6 h-px bg-slate-700 flex-grow max-w-xs"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:-translate-y-2 hover:border-slate-600 hover:shadow-2xl transition-all duration-300 group flex flex-col h-full relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="flex justify-between items-start mb-6 text-slate-400 group-hover:text-primary transition-colors">
                  <FolderGit2 className="w-10 h-10" />
                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors z-10" aria-label="GitHub Repository">
                      <lucideIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <a href={project.github} target="_blank" rel="noopener noreferrer" className="group/title z-10">
                  <h3 className="text-2xl font-bold text-slate-200 mb-4 group-hover/title:text-primary transition-colors">
                    {project.title}
                  </h3>
                </a>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="mb-6 space-y-2">
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Key Features:</h4>
                  <ul className="text-sm text-slate-300 space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-secondary mr-2">▹</span>
                        <span className="opacity-90">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-slate-800/50">
                  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-primary/80 font-mono text-xs">
                    {project.tech.map((techItem, idx) => (
                      <li key={idx} className="bg-primary/10 px-2 py-1 rounded-md">{techItem}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
