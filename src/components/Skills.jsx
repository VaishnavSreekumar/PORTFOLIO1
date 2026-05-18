import React from 'react';
import { skills } from '../data';
import { motion } from 'framer-motion';
import { Terminal, Server, Database, Network, Wrench } from 'lucide-react';

const Skills = () => {
  const categoryIcons = {
    languages: <Terminal size={24} color="var(--accent-primary)" />,
    infrastructure: <Server size={24} color="var(--accent-secondary)" />,
    systems: <Database size={24} color="#ff9d00" />,
    networking: <Network size={24} color="#ff0055" />,
    tools: <Wrench size={24} color="#0055ff" />
  };

  return (
    <section id="skills" className="section" style={{ backgroundColor: 'rgba(5,5,5,0.5)' }}>
      <div className="container">
        <h2 className="section-title">
          <span className="text-gradient">01.</span> Technical Arsenal
        </h2>
        
        <div className="bento-grid">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '12px' }}>
                  {categoryIcons[category]}
                </div>
                <h3 style={{ textTransform: 'capitalize', fontSize: '1.2rem', letterSpacing: '1px' }}>{category}</h3>
              </div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {items.map(skill => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
