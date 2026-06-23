import { useEffect, useRef } from 'react';

const TOKENS = [
  'LLM', 'RAG', '<EOS>', 'Agent', 'Embed', 'Tensor',
  'Prompt', 'Vector', 'Token', 'GPT', 'Chain', '0x4F',
  'Graph', '<UNK>', 'Infer', 'Attn', 'Logit', 'BPE',
];

const COLORS = ['--tok-0', '--tok-1', '--tok-2', '--tok-3', '--tok-4', '--tok-5'];

function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function TokenField() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const root = getComputedStyle(document.documentElement);
    const resolvedColors = COLORS.map((c) => root.getPropertyValue(c).trim());

    let width, height, dpr;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeParticles() {
      const count = width < 700 ? 16 : 26;
      particlesRef.current = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        label: TOKENS[i % TOKENS.length],
        color: resolvedColors[i % resolvedColors.length],
        r: 3,
      }));
    }

    resize();
    makeParticles();

    const reduced = prefersReducedMotion();

    function step() {
      ctx.clearRect(0, 0, width, height);
      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 190) {
            ctx.strokeStyle = `rgba(139, 149, 172, ${0.12 * (1 - dist / 190)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // particles
      ctx.font = '11px "IBM Plex Mono", monospace';
      particles.forEach((p) => {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;

          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const distM = Math.sqrt(dx * dx + dy * dy);
          if (distM < 120) {
            const force = (120 - distM) / 120;
            p.x += (dx / (distM || 1)) * force * 1.1;
            p.y += (dy / (distM || 1)) * force * 1.1;
          }

          if (p.x < -40) p.x = width + 40;
          if (p.x > width + 40) p.x = -40;
          if (p.y < -40) p.y = height + 40;
          if (p.y > height + 40) p.y = -40;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = 'rgba(139, 149, 172, 0.55)';
        ctx.fillText(p.label, p.x + 8, p.y + 3);
      });

      if (!reduced) {
        rafRef.current = requestAnimationFrame(step);
      }
    }

    step();

    function handleMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    function handleLeave() {
      mouseRef.current = { x: -9999, y: -9999 };
    }
    function handleResize() {
      resize();
      makeParticles();
    }

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseleave', handleLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('resize', handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}
