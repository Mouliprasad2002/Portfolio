import { motion } from 'framer-motion';
import { profile } from '../data/content';

export default function Contact() {
  return (
    <section id="contact" className="section" style={{ paddingBottom: 60 }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        style={{
          position: 'relative',
          borderRadius: 20,
          border: '1px solid var(--border)',
          background: 'radial-gradient(circle at 20% 20%, rgba(123,97,255,0.12), transparent 50%), radial-gradient(circle at 85% 85%, rgba(0,229,192,0.10), transparent 50%), var(--surface)',
          padding: 'clamp(36px, 6vw, 72px)',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        <div className="eyebrow" style={{ justifyContent: 'center' }}>Let's talk</div>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(28px, 5vw, 48px)',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: 16,
          letterSpacing: '-0.01em',
        }}>
          Building something in GenAI?<br />Let's build it together.
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 15.5, maxWidth: 480, margin: '0 auto 32px' }}>
          Open to AI/ML, GenAI, and AI Prototyper roles — and always up for talking
          through a hard RAG or agent design problem.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={`mailto:${profile.email}`} className="glow-btn">
            Email me ↗
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="ghost-btn">
            LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="ghost-btn">
            GitHub
          </a>
          <a href={profile.links.tableau} target="_blank" rel="noopener noreferrer" className="ghost-btn">
            Tableau
          </a>
        </div>
      </motion.div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 10,
        marginTop: 40,
        paddingTop: 24,
        borderTop: '1px solid var(--border-soft)',
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        color: 'var(--text-muted)',
      }}>
        <span>{profile.name} · {profile.location}</span>
        <span>Designed &amp; built with React + Framer Motion</span>
      </div>
    </section>
  );
}
