import React, { useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useScroll, useSpring } from 'framer-motion';
import { Plus } from 'lucide-react';
import { stages } from '../../Data/site';
import { WA, waLink } from '../../lib/wa';
import { Reveal } from '../UI/Motion';

const filters = [
  { id: 'all', label: 'Everyone' },
  { id: 'kid', label: 'Children' },
  { id: 'sis', label: 'Sisters' },
];

function Course({ course, dim }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div className={`course ${open ? 'is-open' : ''}`} animate={{ opacity: dim ? 0.28 : 1, filter: dim ? 'grayscale(1)' : 'grayscale(0)' }} transition={{ duration: 0.35 }}>
      <button type="button" className="course-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="name">
          {course.name} <span className="ur" lang="ur">{course.urdu}</span>
        </span>
        <span className="tags">
          {course.for.includes('kid') && <span className="tag kid">{course.kidLabel || 'Children'}</span>}
          {course.for.includes('sis') && <span className="tag">Sisters</span>}
        </span>
        <motion.span className="plus" animate={{ rotate: open ? 45 : 0 }} aria-hidden="true"><Plus size={16} /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="course-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <p>{course.body}</p>
              <a href={waLink(WA.course(course.name))} target="_blank" rel="noopener noreferrer">Ask about this programme</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Programmes() {
  const [filter, setFilter] = useState('all');
  const rail = useRef(null);
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="programmes" aria-labelledby="p-title">
      <div className="wrap">
        <div className="prog-head">
          <Reveal>
            <span className="label">Programmes</span>
            <h2 id="p-title">From the first letter to the meaning of the Quran</h2>
            <p className="intro">Seven programmes on one pathway, so every student always knows the next step. Open any programme to read more.</p>
          </Reveal>
          <LayoutGroup>
            <div className="filters" role="group" aria-label="Show programmes for">
              {filters.map((f) => (
                <button key={f.id} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {filter === f.id && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  <span>{f.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <div className="journey" ref={rail}>
          <div className="journey-rail" aria-hidden="true">
            <motion.div className="journey-fill" style={{ scaleY: fill }} />
          </div>
          {stages.map((s, i) => (
            <Reveal key={s.name} className="stage" delay={0.05 * i}>
              <span className="stage-dot" aria-hidden="true">{i + 1}</span>
              <div className="stage-name">
                <span className="stage-step">{s.step}</span>
                <h3>{s.name}</h3>
                <p>{s.sub}</p>
              </div>
              <div className="stage-courses">
                {s.courses.map((c) => (
                  <Course key={c.name} course={c} dim={filter !== 'all' && !c.for.includes(filter)} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="guide">
          <p>Not sure where to start? A teacher will assess the current level and recommend the right programme.</p>
          <a className="btn btn-blue" href={waLink(WA.choose)} target="_blank" rel="noopener noreferrer">Help me choose</a>
        </Reveal>
      </div>
    </section>
  );
}
