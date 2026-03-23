import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo, education, certifications } from '../data/portfolioData';
import { GraduationCap, MapPin, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100">About Me</h2>
            <div className="ml-6 h-px bg-slate-700 flex-grow max-w-xs"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-slate-300 leading-relaxed text-lg">
                {personalInfo.about}
              </p>
              
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="text-primary w-5 h-5 flex-shrink-0" />
                <span>Operating from {personalInfo.location}</span>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 relative overflow-hidden group hover:border-slate-700 transition-colors shadow-lg">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:bg-primary/10 transition-colors duration-500"></div>
                
                <h3 className="text-xl font-semibold text-slate-200 mb-6 flex items-center gap-3">
                  <GraduationCap className="text-primary w-6 h-6" />
                  Education
                </h3>
                
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-primary before:rounded-full">
                    <h4 className="text-lg font-medium text-slate-200">{edu.degree}</h4>
                    <p className="text-primary font-mono text-sm mb-3">{edu.school}</p>
                    <ul className="space-y-2">
                      {edu.details.map((detail, idx) => (
                        <li key={idx} className="text-slate-400 text-sm leading-relaxed">{detail}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 relative overflow-hidden group hover:border-slate-700 transition-colors shadow-lg">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-[100px] -z-10 group-hover:bg-secondary/10 transition-colors duration-500"></div>
                
                <h3 className="text-xl font-semibold text-slate-200 mb-6 flex items-center gap-3">
                  <Award className="text-secondary w-6 h-6" />
                  Certifications
                </h3>
                
                <div className="space-y-6">
                  {certifications.map((cert, index) => (
                    <div key={index} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-secondary before:rounded-full">
                      <h4 className="text-base font-medium text-slate-200">{cert.title}</h4>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-slate-400 text-sm">{cert.issuer}</span>
                        <span className="text-secondary font-mono text-xs">{cert.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
