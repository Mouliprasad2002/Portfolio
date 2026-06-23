import { motion } from 'framer-motion';
import { experience } from '../data/content';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
      >
        <div className="eyebrow">Experience</div>
        <h2 className="section-title">Where the work happened</h2>
        <p className="section-sub">Most recent first.</p>
      </motion.div>

      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute',
          left: 7,
          top: 8,
          bottom: 8,
          width: 1,
          background: 'linear-gradient(to bottom, var(--accent), var(--border) 60%, transparent)',
        }} />

        {experience.map((job, i) => (
          <motion.div
            key={job.role + job.org}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ position: 'relative', paddingLeft: 36, marginBottom: 48 }}
          >
            <span style={{
              position: 'absolute',
              left: 0,
              top: 6,
              width: 15,
              height: 15,
              borderRadius: '50%',
              background: 'var(--bg)',
              border: '2px solid var(--accent)',
              boxShadow: '0 0 12px var(--accent-soft)',
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'baseline' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, color: 'var(--text-primary)' }}>
                {job.role}
              </h3>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--accent)' }}>
                {job.period}
              </span>
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>
              {job.org} · {job.location}
            </div>

            <ul style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10, listStyle: 'none' }}>
              {job.points.map((pt, pi) => (
                <li key={pi} style={{
                  fontSize: 14.5,
                  lineHeight: 1.7,
                  color: 'var(--text-secondary)',
                  paddingLeft: 18,
                  position: 'relative',
                  listStyle: 'none',
                }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--text-muted)' }}>›</span>
                  {pt}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
