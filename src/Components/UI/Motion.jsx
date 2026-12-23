import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

// Fades and lifts its children into view once, as they scroll in.
export function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Parent/child pair for staggered lists.
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
export const rise = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function Stagger({ as = 'div', className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} {...rest}>
      {children}
    </Tag>
  );
}

// Card that leans toward the pointer in 3D, with a soft glare following it.
export function TiltCard({ as = 'div', max = 9, className = '', children, ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);

  const onMove = (e) => {
    if (reduced || e.pointerType === 'touch') return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => { px.set(0.5); py.set(0.5); };

  const Tag = motion[as];
  return (
    <Tag
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, '--gx': glareX, '--gy': glareY }}
      {...rest}
    >
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </Tag>
  );
}

// Rub el Hizb: two squares, one turned 45°, spinning on two axes in 3D.
// Two copies a few pixels apart in depth give it visible thickness.
export function Octagram({ size = 60, className = '', style, duration = 18, delay = 0 }) {
  return (
    <span className={`octagram ${className}`} style={{ width: size, height: size, '--spin': `${duration}s`, '--delay': `${delay}s`, ...style }} aria-hidden="true">
      <span className="octa-inner">
        {['back', 'front'].map((side) => (
          <svg key={side} viewBox="0 0 100 100" className={`octa-${side}`}>
            <rect x="18" y="18" width="64" height="64" />
            <rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" />
            <circle cx="50" cy="50" r="11" />
          </svg>
        ))}
      </span>
    </span>
  );
}
