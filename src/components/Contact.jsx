import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono mb-4 tracking-wider">What's Next?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">Get In Touch</h2>
          
          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            I am currently looking for new opportunities as a Java Backend Developer. 
            Whether you have a question, a project idea, or just want to say hi, 
            my inbox is always open.
          </p>
          
          <a 
            href={`mailto:${personalInfo.email}`} 
            className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/10 transition-colors shadow-[0_0_15px_rgba(56,189,248,0.1)] hover:shadow-[0_0_25px_rgba(56,189,248,0.2)]"
          >
            <Mail className="w-5 h-5" />
            Say Hello
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
