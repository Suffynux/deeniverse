import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Flower2, Sprout } from 'lucide-react';
import { doors } from '../../Data/site';
import { waLink } from '../../lib/wa';
import { Reveal, Stagger, TiltCard, rise } from '../UI/Motion';

const icons = { child: Sprout, sister: Flower2, book: BookOpen };

export default function Paths() {
  // On phones and tablets the doors sit side by side and swipe; the dots follow.
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const offsetOf = (slot) => slot.offsetLeft + slot.offsetWidth / 2 - track.current.clientWidth / 2;
  const onScroll = () => {
    const { scrollLeft, children } = track.current;
    const gaps = [...children].map((c) => Math.abs(offsetOf(c) - scrollLeft));
    setActive(gaps.indexOf(Math.min(...gaps)));
  };
  const goTo = (i) => track.current.scrollTo({ left: offsetOf(track.current.children[i]), behavior: 'smooth' });

  return (
    <section id="paths" aria-labelledby="paths-title">
      <div className="wrap">
        <Reveal className="section-head center">
          <span className="label">Three ways in</span>
          <h2 id="paths-title">Every learner arrives with a different question</h2>
          <p className="intro">Choose the door closest to yours. Each one leads to a teacher who will meet you where you are.</p>
        </Reveal>

        <Stagger className="doors" ref={track} onScroll={onScroll}>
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
        <div className="door-dots" role="group" aria-label="Choose a path">
          {doors.map((d, i) => (
            <button key={d.who} type="button" aria-label={d.who} aria-current={active === i} onClick={() => goTo(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
