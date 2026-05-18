import React from 'react';
import { personalInfo } from '../data';
import { Terminal } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ 
      borderTop: '1px solid var(--border-color)', 
      padding: '3rem 0',
      background: 'var(--bg-secondary)',
      marginTop: '4rem'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.2rem' }}>
          <Terminal size={24} color="var(--accent-primary)" />
          <span className="mono text-gradient">VS_SYSTEMS</span>
        </a>
        
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', maxWidth: '500px', fontSize: '0.9rem' }}>
          Designed and engineered for high-performance and zero-trust security.
        </p>
        
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>GitHub</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>LinkedIn</a>
          <a href={`mailto:${personalInfo.email}`} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email</a>
        </div>
        
        <div className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '2rem' }}>
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
