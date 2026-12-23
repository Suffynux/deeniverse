import React from 'react';
import { motion } from 'framer-motion';
import { Lock, MessagesSquare, UserCheck, Users } from 'lucide-react';
import { promises } from '../../Data/site';
import { Reveal, Stagger, TiltCard, rise } from '../UI/Motion';

const icons = [MessagesSquare, Lock, UserCheck, Users];

export default function Safety() {
  return (
    <section className="safety band-blue" id="safety" aria-labelledby="s-title">
      <div className="wrap safety-grid">
        <div>
          <Reveal>
            <span className="label on-band">Safety and trust</span>
            <h2 id="s-title">A safe space for sisters and children</h2>
            <p className="intro">Protecting the women and children who learn with us is a responsibility we take as seriously as the lesson itself.</p>
          </Reveal>
          <Stagger className="promises">
            {promises.map((p, i) => {
              const Icon = icons[i];
              return (
                <motion.div key={p.title} className="promise" variants={rise}>
                  <span className="promise-icon"><Icon size={20} strokeWidth={1.7} /></span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
        <Reveal delay={0.15}>
          <h3 className="teachers-title">You deserve to know who is teaching</h3>
          <p className="teachers-sub">Full teacher profiles with qualifications and languages will be published here.</p>
          <div className="teachers">
            {[0, 1, 2].map((i) => (
              <TiltCard key={i} className="teacher" max={10}>
                <div className="teacher-frame">
                  <span className="teacher-shimmer" />
                  <span>Profile coming soon</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
