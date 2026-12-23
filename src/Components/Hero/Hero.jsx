import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ribbon } from '../../Data/site';
import { WA, waLink } from '../../lib/wa';
import { Octagram } from '../UI/Motion';
import Sky from './Sky';

const Lantern = ({ className, delay }) => (
  <div className={`lantern ${className}`} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
    <span className="lantern-cord" />
    <svg viewBox="0 0 60 110">
      <path className="l-metal" d="M30 0v8M22 8h16l4 8H18z" />
      <path className="l-metal" d="M18 16h24l8 18H10z" />
      <path className="l-glass" d="M12 34h36l-4 44H16z" />
      <path className="l-frame" d="M30 34v44M21 34l-2 44M39 34l2 44" />
      <path className="l-metal" d="M14 78h32l-6 12H20z" />
      <path className="l-metal" d="M26 90h8l-4 14z" />
      <circle className="l-flame" cx="30" cy="58" r="6" />
    </svg>
  </div>
);

const ease = [0.22, 1, 0.36, 1];
// `z` lifts each line off the portal so the 3D tilt reads as depth.
const fadeUp = (delay, z = 20) => ({
  style: { z },
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 90, damping: 18 };
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), spring);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), spring);
  const far = { x: useSpring(useTransform(mx, (v) => v * -26), spring), y: useSpring(useTransform(my, (v) => v * -18), spring) };
  const near = { x: useSpring(useTransform(mx, (v) => v * 48), spring), y: useSpring(useTransform(my, (v) => v * 34), spring) };

  const onMove = (e) => {
    if (reduced || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section className="hero" aria-labelledby="hero-title" onPointerMove={onMove} onPointerLeave={onLeave}>
      <Sky />
      <div className="celestial" aria-hidden="true">
        <span className="sun" />
        <span className="moon" />
      </div>
      <Lantern className="lantern-l" delay={0} />
      <Lantern className="lantern-r" delay={-1.6} />

      <motion.div className="hero-layer" style={far} aria-hidden="true">
        <Octagram size={54} className="o-1" duration={22} />
        <Octagram size={30} className="o-2" duration={16} delay={-4} />
        <Octagram size={22} className="o-5" duration={14} delay={-2} />
      </motion.div>
      <motion.div className="hero-layer" style={near} aria-hidden="true">
        <Octagram size={84} className="o-3" duration={26} delay={-8} />
        <Octagram size={40} className="o-4" duration={19} delay={-3} />
      </motion.div>

      <div className="wrap hero-stage">
        <motion.div className="portal" style={{ rotateX: rotX, rotateY: rotY }}>
          <svg className="frame" viewBox="0 0 620 820" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="arch-stroke" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F5A04F" />
                <stop offset="1" stopColor="#F08622" />
              </linearGradient>
            </defs>
            <path className="fill" d="M20 820 V310 A290 290 0 0 1 600 310 V820 Z" />
            <path className="outer" d="M20 820 V310 A290 290 0 0 1 600 310 V820" stroke="url(#arch-stroke)" />
            <path className="inner" d="M44 820 V310 A266 266 0 0 1 576 310 V820" />
          </svg>
          <div className="portal-glow" aria-hidden="true" />

          <div className="portal-content">
            <motion.span className="label" {...fadeUp(0.3, 20)}>The Farewell Sermon, Arafat, 10 AH</motion.span>
            <motion.div className="ar hero-ar" lang="ar" {...fadeUp(0.5, 70)}>اللَّهُمَّ هَلْ بَلَّغْتُ</motion.div>
            <motion.h1 id="hero-title" {...fadeUp(0.7, 45)}>&ldquo;Have I conveyed the message?&rdquo;</motion.h1>
            <motion.p className="lead" {...fadeUp(0.9)}>
              The Prophet Muhammad &#xFDFA; asked this at Arafat, then told those present to carry it to those who were absent. Deeniverse carries it to sisters and children up to 12, in English and Urdu, wherever they live.
            </motion.p>
            <motion.p className="ur hero-ur" lang="ur" {...fadeUp(1.05)}>یہ پیغام عرفات سے چلا تھا، اب آپ کے گھر تک پہنچ رہا ہے۔</motion.p>
            <motion.div className="actions" {...fadeUp(1.2, 60)}>
              <a className="btn btn-orange btn-shine" href={waLink(WA.trial)} target="_blank" rel="noopener noreferrer">Book a free trial class</a>
              <Link className="btn btn-line" to="/#paths">Find the right path</Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="ribbon" aria-label="Who we serve">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div className="marquee-track" key={k} aria-hidden={k === 1}>
              {[...ribbon, ...ribbon].map((r, i) => (
                <span key={i}>{r}<i className="diamond" /></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
