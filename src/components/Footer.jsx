import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h3 className="text-xl font-bold text-slate-100 mb-6">{personalInfo.name}</h3>

        <div className="flex space-x-6 mb-8">
          <a href={personalInfo.github} target="https://github.com/Bash77/Bash77" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors p-2 hover:bg-slate-800 rounded-full">
            <span className="sr-only">GitHub</span>
            <Github className="h-5 w-5" />
          </a>
          <a href={personalInfo.linkedin} target="https://www.linkedin.com/in/bashirmohamedali/" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors p-2 hover:bg-slate-800 rounded-full">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="h-5 w-5" />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="text-slate-400 hover:text-primary transition-colors p-2 hover:bg-slate-800 rounded-full">
            <span className="sr-only">Email</span>
            <Mail className="h-5 w-5" />
          </a>
        </div>

        <div className="text-center">
          <p className="text-slate-400 text-sm">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
