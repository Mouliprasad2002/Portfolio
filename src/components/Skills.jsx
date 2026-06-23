import { motion } from 'framer-motion';
import { skills } from '../data/content';

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-soft)' }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
      >
        <div className="eyebrow">Stack</div>
        <h2 className="section-title">Tools I reach for</h2>
        <p className="section-sub">
          Grouped by what they're actually for, not just a wall of logos.
        </p>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {skills.map((group, gi) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: gi * 0.06 }}
            style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}
          >
            <div style={{
              width: 160,
              flexShrink: 0,
              fontFamily: 'var(--font-mono)',
              fontSize: 12.5,
              color: 'var(--text-muted)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              paddingTop: 10,
            }}>
              {group.group}
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flex: 1 }}>
              {group.items.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .skill-chip {
          padding: 9px 16px;
          font-size: 13.5px;
          font-family: var(--font-body);
          color: var(--text-secondary);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 999px;
          transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .skill-chip:hover {
          border-color: var(--accent);
          color: var(--accent);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px -8px var(--accent);
        }
      `}</style>
    </section>
  );
}
