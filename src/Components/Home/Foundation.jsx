import React from 'react';
import { motion } from 'framer-motion';
import { principles } from '../../Data/site';
import { Octagram, Reveal } from '../UI/Motion';

export default function Foundation() {
  return (
    <section className="foundation tint" id="foundation" aria-labelledby="f-title">
      <Octagram size={360} className="bg-octa" duration={80} />
      <div className="wrap">
        <div className="foundation-top">
          <Reveal>
            <span className="label">Our foundation</span>
            <h2 id="f-title">Six principles from the Farewell Sermon, and what they mean in our classrooms</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="intro">Delivered on the plain of Arafat during the Farewell Pilgrimage, the sermon set out principles for every people and every age. We built our institute on them.</p>
          </Reveal>
        </div>

        <div className="charter">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              className="article"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -12% 0px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="article-head">
                <span className="article-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
              </div>
              <div className="article-body">
                <p className="article-lead">{p.body}</p>
                <div className="article-practice">
                  <b>In our classrooms</b>
                  <p>{p.practice}</p>
                </div>
              </div>
              <div className="cite">
                <span className="ar shimmer" lang="ar">{p.arabic}</span>
                <span className="cite-source">{p.source}</span>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="note">Principles are summarised by meaning. Arabic excerpts, wording and gradings are reviewed by our scholars before publication.</p>
      </div>
    </section>
  );
}
