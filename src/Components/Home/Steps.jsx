import React from 'react';
import { motion } from 'framer-motion';
import { steps } from '../../Data/site';
import { WA, waLink } from '../../lib/wa';
import { Reveal } from '../UI/Motion';

export default function Steps() {
  return (
    <section id="how" aria-labelledby="h-title">
      <div className="wrap">
        <Reveal>
          <span className="label">How to begin</span>
          <h2 id="h-title">Four steps to your first class</h2>
        </Reveal>
        <ol className="steps">
          <motion.span
            className="steps-line"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              className="step"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.32 }}
            >
              <motion.div
                className="n"
                initial={{ scale: 0.4, rotate: -90 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.3 + i * 0.32 }}
              >
                {i + 1}
              </motion.div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </motion.li>
          ))}
        </ol>
        <Reveal className="steps-cta">
          <a className="btn btn-orange btn-shine" href={waLink(WA.start)} target="_blank" rel="noopener noreferrer">Start with step one</a>
        </Reveal>
      </div>
    </section>
  );
}
