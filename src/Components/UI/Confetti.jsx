import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#F08622', '#043C7F', '#FFC37A', '#2F6FD0', '#25D366', '#FFFFFF'];

// One burst of paper bits from the centre of its parent. Change `burst`
// (any key) to fire again; render nothing when it is falsy.
export default function Confetti({ burst, count = 26 }) {
  const bits = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 80 + Math.random() * 110;
        return {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 40,
          r: Math.random() * 540 - 270,
          c: COLORS[i % COLORS.length],
          w: 6 + Math.random() * 6,
          round: Math.random() < 0.3,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burst, count]
  );
  if (!burst) return null;
  return (
    <span className="confetti" aria-hidden="true" key={burst}>
      {bits.map((b, i) => (
        <motion.i
          key={i}
          style={{ background: b.c, width: b.w, height: b.round ? b.w : b.w * 0.45, borderRadius: b.round ? '50%' : 2 }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
          animate={{ x: b.x, y: [0, b.y, b.y + 90], opacity: [1, 1, 0], rotate: b.r, scale: 1 }}
          transition={{ duration: 1.3, ease: 'easeOut', times: [0, 0.45, 1] }}
        />
      ))}
    </span>
  );
}
