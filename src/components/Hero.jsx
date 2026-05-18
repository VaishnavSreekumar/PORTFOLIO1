import React from 'react';
import { personalInfo } from '../data';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FiGithub as Github, FiLinkedin as Linkedin, FiMail as Mail } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="about" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ height: '2px', width: '40px', background: 'var(--accent-primary)' }}></span>
            <span className="mono" style={{ color: 'var(--accent-primary)', letterSpacing: '2px', textTransform: 'uppercase' }}>System Initialized</span>
          </div>
          
          <h1 style={{ fontSize: '4.5rem', marginBottom: '1rem', lineHeight: '1.1' }}>
            {personalInfo.name}
          </h1>
          
          <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '2rem', fontWeight: '500' }}>
            {personalInfo.title}
          </h2>
          
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '700px' }}>
            {personalInfo.summary}
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn-primary">
              View Architecture
            </a>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn-outline" style={{ padding: '0.8rem' }}>
                <Github size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn-outline" style={{ padding: '0.8rem' }}>
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="btn-outline" style={{ padding: '0.8rem' }}>
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 'fit-content', opacity: 0.5 }}
          >
            <span className="mono" style={{ fontSize: '0.8rem', marginBottom: '0.5rem' }}>SCROLL TO EXPLORE</span>
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
