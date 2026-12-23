import React from 'react';
import { motion } from 'framer-motion';
import { openToAll } from '../../Data/site';
import { Reveal, Stagger, rise } from '../UI/Motion';

// Eight-fold star tiling, drawn once and slowly rotated behind the band.
const Pattern = () => (
  <svg className="girih" viewBox="0 0 400 400" aria-hidden="true">
    <defs>
      <pattern id="girih" width="80" height="80" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <rect x="20" y="20" width="40" height="40" />
          <rect x="20" y="20" width="40" height="40" transform="rotate(45 40 40)" />
          <path d="M0 40h20M60 40h20M40 0v20M40 60v20" />
          <circle cx="40" cy="40" r="6" />
        </g>
      </pattern>
    </defs>
    <rect width="400" height="400" fill="url(#girih)" />
  </svg>
);

export default function OpenToAll() {
  return (
    <section className="open band" aria-labelledby="o-title">
      <Pattern />
      <div className="wrap">
        <Reveal>
          <span className="label on-band">Open to all</span>
          <h2 id="o-title">Quran and Sunnah, with nothing added and no one turned away</h2>
          <p className="ur" lang="ur">قرآن و سنت، بغیر کسی تفریق کے</p>
        </Reveal>
        <Stagger className="cols">
          {openToAll.map((c) => (
            <motion.div key={c.title} variants={rise}>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
