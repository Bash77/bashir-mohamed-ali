import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';
import { Server, Database, Wrench, Layout } from 'lucide-react';

const iconMap = {
  "Backend": <Server className="w-6 h-6 text-primary" />,
  "Databases": <Database className="w-6 h-6 text-secondary" />,
  "Tools & Infrastructure": <Wrench className="w-6 h-6 text-purple-400" />,
  "Frontend (Full-stack Awareness)": <Layout className="w-6 h-6 text-orange-400" />
};

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Technical Skills</h2>
            <div className="ml-6 h-px bg-slate-700 flex-grow max-w-xs"></div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {skills.map((skillGroup, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 hover:bg-slate-800/60 hover:border-slate-700 transition-all duration-300 shadow-md group"
              >
                <div className="bg-slate-950/80 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-slate-800 shadow-sm group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.15)] transition-all">
                  {iconMap[skillGroup.category] || <Server className="w-6 h-6 text-primary" />}
                </div>
                
                <h3 className="text-xl font-semibold text-slate-200 mb-5">{skillGroup.category}</h3>
                
                <ul className="space-y-3">
                  {skillGroup.items.map((item, idx) => (
                    <li key={idx} className="flex items-center text-slate-400 text-sm group-hover:text-slate-300 transition-colors">
                      <span className="w-1.5 h-1.5 bg-primary/60 rounded-full mr-3 flex-shrink-0 group-hover:bg-primary transition-colors"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
