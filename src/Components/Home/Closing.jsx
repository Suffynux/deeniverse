import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WA, waLink } from '../../lib/wa';
import Logo from '../UI/Logo';
import { Octagram, Reveal } from '../UI/Motion';

export default function Closing() {
  return (
    <section className="closing" aria-labelledby="c-title">
      <Octagram size={520} className="closing-octa" duration={90} />
      <div className="wrap">
        <Reveal>
          <motion.div className="closing-logo" animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <Logo />
          </motion.div>
          <h2 id="c-title">The message has travelled fourteen centuries. Let it reach your home next.</h2>
          <p className="intro">Begin with one conversation. We will help you, or your child, take the first step with the Book of Allah.</p>
          <div className="actions">
            <a className="btn btn-orange btn-shine" href={waLink(WA.begin)} target="_blank" rel="noopener noreferrer">Begin your Quran journey</a>
            <Link className="btn btn-line" to="/#programmes">See all programmes</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
