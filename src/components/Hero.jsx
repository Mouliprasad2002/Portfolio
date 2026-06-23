import { motion } from 'framer-motion';
import TokenField from './TokenField';
import ScrambleText from './ScrambleText';
import { profile, stats } from '../data/content';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
};

export default function Hero() {
  return (
    <section
      id="top"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 18% 22%, rgba(123,97,255,0.14), transparent 45%), radial-gradient(circle at 82% 78%, rgba(0,229,192,0.12), transparent 45%)',
      }}
    >
      <TokenField />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1140,
          margin: '0 auto',
          padding: '0 32px',
          width: '100%',
        }}
      >
        <motion.div variants={item} className="eyebrow">
          Open to AI / ML & GenAI roles
        </motion.div>

        <motion.h1
          variants={item}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(38px, 7vw, 76px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            maxWidth: 820,
          }}
        >
          {profile.name}
        </motion.h1>

        <motion.div
          variants={item}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(16px, 2.4vw, 22px)',
            color: 'var(--accent)',
            marginTop: 14,
            minHeight: 30,
          }}
        >
          <span style={{ color: 'var(--text-muted)' }}>{'> '}</span>
          <ScrambleText words={profile.rolesCycle} />
          <span className="cursor-blink" style={{ color: 'var(--accent)' }}>_</span>
        </motion.div>

        <motion.p
          variants={item}
          style={{
            marginTop: 26,
            maxWidth: 560,
            fontSize: 16.5,
            lineHeight: 1.75,
            color: 'var(--text-secondary)',
          }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} style={{ display: 'flex', gap: 14, marginTop: 36, flexWrap: 'wrap' }}>
          <a href="#projects" className="glow-btn">
            See my work →
          </a>
          <a href="#contact" className="ghost-btn">
            Get in touch
          </a>
        </motion.div>

        <motion.div
          variants={item}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: 24,
            marginTop: 64,
            maxWidth: 640,
            borderTop: '1px solid var(--border-soft)',
            paddingTop: 28,
          }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 26,
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}>
                {s.value}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.4 }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          style={{
            width: 1,
            height: 28,
            background: 'linear-gradient(to bottom, var(--accent), transparent)',
          }}
        />
      </motion.div>

      <style>{`
        .cursor-blink { animation: blink 1.1s step-start infinite; }
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>
    </section>
  );
}
