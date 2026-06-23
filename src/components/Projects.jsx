import { motion } from 'framer-motion';
import { projects } from '../data/content';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="section" style={{ background: 'var(--bg-soft)' }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
      >
        <div className="eyebrow">Projects</div>
        <h2 className="section-title">Things I've built</h2>
        <p className="section-sub">
          Move your cursor over a card — small touches like this are most of what
          "prototyping" actually looks like day to day.
        </p>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 22,
      }}>
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
