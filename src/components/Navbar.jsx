import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/content';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scrolled ? '14px 32px' : '22px 32px',
        background: scrolled ? 'rgba(10, 14, 20, 0.78)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-soft)' : '1px solid transparent',
        transition: 'padding 0.3s ease, background 0.3s ease, border-color 0.3s ease',
      }}
    >
      <a href="#top" style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 15,
        color: 'var(--text-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <span style={{ color: 'var(--accent)' }}>~/</span>mouli
      </a>

      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} className="nav-links">
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            style={{
              fontSize: 13.5,
              color: 'var(--text-secondary)',
              fontWeight: 500,
              position: 'relative',
            }}
            className="nav-link"
          >
            {l.label}
          </a>
        ))}
        <a href={profile.links.resume} download className="ghost-btn" style={{ padding: '8px 18px', fontSize: 13 }}>
          Resume
        </a>
      </div>

      <style>{`
        .nav-link { transition: color 0.2s ease; }
        .nav-link:hover { color: var(--accent); }
        @media (max-width: 768px) {
          .nav-links a:not(:last-child) { display: none; }
        }
      `}</style>
    </motion.nav>
  );
}
