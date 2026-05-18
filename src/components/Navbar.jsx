import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data';
import { Menu, X, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      padding: scrolled ? '1rem 0' : '1.5rem 0',
      background: scrolled ? 'rgba(5, 5, 5, 0.8)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent',
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.2rem' }}>
          <Terminal size={24} color="var(--accent-primary)" />
          <span className="mono text-gradient">VS_SYSTEMS</span>
        </a>

        <nav style={{ display: 'flex', gap: '2rem' }} className="desktop-nav">
          {['About', 'Skills', 'Projects', 'Experience'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ fontSize: '0.9rem', fontWeight: 500, letterSpacing: '1px' }}>
              <span className="text-gradient">{'// '}</span>{item.toUpperCase()}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
