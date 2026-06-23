import { useEffect, useRef, useState } from 'react';

const CHARS = '01<>/{}#_*ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export default function ScrambleText({ words, interval = 2600, className }) {
  const [display, setDisplay] = useState(words[0]);
  const indexRef = useRef(0);
  const frameRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = setInterval(() => {
      const nextIndex = (indexRef.current + 1) % words.length;
      const target = words[nextIndex];
      const current = words[indexRef.current];
      const maxLen = Math.max(target.length, current.length);
      let frame = 0;
      const totalFrames = 14;

      function tick() {
        frame++;
        const revealCount = Math.floor((frame / totalFrames) * maxLen);
        let out = '';
        for (let i = 0; i < maxLen; i++) {
          if (i < revealCount) {
            out += target[i] || '';
          } else if (i < target.length) {
            out += CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }
        setDisplay(out);
        if (frame < totalFrames) {
          frameRef.current = setTimeout(tick, 28);
        } else {
          setDisplay(target);
          indexRef.current = nextIndex;
        }
      }
      tick();
    }, interval);

    return () => {
      clearInterval(timer);
      if (frameRef.current) clearTimeout(frameRef.current);
    };
  }, [words, interval]);

  return <span className={className}>{display}</span>;
}
