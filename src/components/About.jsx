import { motion } from 'framer-motion';
import { education } from '../data/content';

export default function About() {
  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="eyebrow">About</div>
        <h2 className="section-title">From infrastructure to intelligence</h2>
      </motion.div>

      <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap', marginTop: 32 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ flex: '1 1 420px', minWidth: 280 }}
        >
          <p style={{ fontSize: 16.5, lineHeight: 1.85, color: 'var(--text-secondary)' }}>
            I'm a Systems Engineer at TCS, working inside a Generative AI product team where
            my day-to-day is building LLM chatbots, RAG pipelines, and agentic workflows using
            LangChain and LangGraph — then turning the ones that work into reusable templates
            other teams can pick up.
          </p>
          <p style={{ fontSize: 16.5, lineHeight: 1.85, color: 'var(--text-secondary)', marginTop: 18 }}>
            Before that, I was doing predictive modeling and time-series forecasting as a Data
            Scientist Intern, and shipping freelance ML projects on the side — everything from
            GANs to CAD-based aircraft design. I like problems where you can't just look up the
            answer; you have to run the experiment and see what the model actually does.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            flex: '0 1 320px',
            minWidth: 260,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: 28,
            alignSelf: 'flex-start',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: 14 }}>
            EDUCATION
          </div>
          <div style={{ fontWeight: 600, fontSize: 15.5, color: 'var(--text-primary)' }}>
            {education.degree}
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 6 }}>
            {education.school}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            {education.location}
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-soft)',
          }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)' }}>
              {education.detail}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
              {education.period}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
