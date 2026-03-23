import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center overflow-hidden relative bg-black">
      
      {/* Target Image Container */}
      <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full z-0 opacity-30 lg:opacity-100">
        {/* Gradient overlays to blend the image seamlessly into the black background */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 h-1/3 bottom-0 top-auto"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent z-10 h-32 top-0"></div>
        
        {/* The user's image */}
        <img 
          src="/profile.jpeg" 
          alt={personalInfo.name}
          className="w-full h-full object-cover object-center grayscale contrast-125 brightness-90"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full h-full flex items-center">
        <div className="max-w-2xl pt-32 pb-24 lg:py-32">
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl sm:text-7xl font-bold text-white mb-2 tracking-tight leading-[1.1]"
          >
            Hi, I'm {personalInfo.name.split(' ')[0]}
            <br />
            {personalInfo.title}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 mb-10 max-w-xl leading-relaxed mt-6 font-serif tracking-wide"
          >
            {personalInfo.tagline}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#contact" className="px-10 py-4 bg-primary text-white font-bold tracking-wide hover:bg-primary/90 transition-colors shadow-[0_4px_20px_rgba(244,63,94,0.4)] rounded-sm">
              Hire Me
            </a>
            <a href="#projects" className="px-10 py-4 bg-transparent border border-slate-700 text-white font-bold tracking-wide hover:border-slate-400 transition-colors rounded-sm">
              Latest Works
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
