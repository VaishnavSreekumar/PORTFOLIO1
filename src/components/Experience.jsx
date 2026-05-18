import React from 'react';
import { experience, education, achievements } from '../data';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section" style={{ backgroundColor: 'rgba(5,5,5,0.5)' }}>
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">03.</span> Career & Education
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', maxWidth: '800px', margin: '0 auto' }}>
          
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <Briefcase size={28} color="var(--accent-primary)" />
              <h3 style={{ fontSize: '1.8rem' }}>Experience</h3>
            </div>
            
            <div style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {experience.map((exp, i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-2.4rem', top: '0.2rem', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-primary)', boxShadow: '0 0 10px var(--accent-primary)' }}></div>
                  
                  <h4 style={{ fontSize: '1.3rem', marginBottom: '0.2rem' }}>{exp.role}</h4>
                  <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    <span>{exp.company}</span>
                    <span>•</span>
                    <span>{exp.type}</span>
                    <span>•</span>
                    <span className="mono text-gradient">{exp.period}</span>
                  </div>
                  
                  <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                    {exp.responsibilities.map((resp, j) => (
                      <li key={j} style={{ marginBottom: '0.5rem' }}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', marginTop: '2rem' }}>
              <GraduationCap size={28} color="var(--accent-secondary)" />
              <h3 style={{ fontSize: '1.8rem' }}>Education</h3>
            </div>
            
            <div style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '2rem' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-2.4rem', top: '0.2rem', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-secondary)', boxShadow: '0 0 10px var(--accent-secondary)' }}></div>
                
                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.2rem' }}>{education.degree}</h4>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  <span>{education.institution}</span>
                  <span>•</span>
                  <span className="mono" style={{ color: 'var(--accent-secondary)' }}>{education.period}</span>
                </div>
                
                <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  <strong>CGPA:</strong> <span className="mono text-gradient">{education.cgpa}</span>
                </div>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {education.coursework.map(course => (
                    <span key={course} className="tag" style={{ fontSize: '0.75rem' }}>{course}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Achievements & Research */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', marginTop: '2rem' }}>
              <Award size={28} color="#ff9d00" />
              <h3 style={{ fontSize: '1.8rem' }}>Research & Open Source</h3>
            </div>
            
            <div className="glass-panel" style={{ background: 'rgba(255,157,0,0.02)', borderColor: 'rgba(255,157,0,0.1)' }}>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                {achievements.map((ach, i) => (
                  <li key={i} style={{ marginBottom: '1rem' }}>{ach}</li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
