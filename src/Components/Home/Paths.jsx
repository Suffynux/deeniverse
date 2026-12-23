import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Flower2, Sprout } from 'lucide-react';
import { doors } from '../../Data/site';
import { waLink } from '../../lib/wa';
import { Reveal, Stagger, TiltCard, rise } from '../UI/Motion';

const icons = { child: Sprout, sister: Flower2, book: BookOpen };

export default function Paths() {
  return (
    <section id="paths" aria-labelledby="paths-title">
      <div className="wrap">
        <Reveal className="section-head center">
          <span className="label">Three ways in</span>
          <h2 id="paths-title">Every learner arrives with a different question</h2>
          <p className="intro">Choose the door closest to yours. Each one leads to a teacher who will meet you where you are.</p>
        </Reveal>

        <Stagger className="doors">
          {doors.map((d) => {
            const Icon = icons[d.icon];
            return (
              <motion.div key={d.who} variants={rise} className="door-slot">
                <TiltCard as="article" className={`door ${d.featured ? 'featured' : ''}`}>
                  <div className="door-icon"><Icon size={26} strokeWidth={1.6} /></div>
                  <div className="who">{d.who}</div>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                  <p className="ur" lang="ur">{d.urdu}</p>
                  <ul>
                    {d.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <a className={`btn ${d.featured ? 'btn-orange' : 'btn-line'}`} href={waLink(d.wa)} target="_blank" rel="noopener noreferrer">
                    {d.cta}
                  </a>
                </TiltCard>
              </motion.div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
