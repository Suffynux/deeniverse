import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '../../Data/site';
import { WA, waLink } from '../../lib/wa';
import { Reveal } from '../UI/Motion';

export default function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq" aria-labelledby="q-title">
      <div className="wrap faq-grid">
        <Reveal>
          <span className="label">Questions</span>
          <h2 id="q-title">What families ask before they begin</h2>
          <p className="intro">Something else on your mind? <a className="text-link" href={waLink(WA.question)} target="_blank" rel="noopener noreferrer">Message us</a> and our team will reply.</p>
        </Reveal>
        <Reveal delay={0.1}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button type="button" className="faq-q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span>{f.q}</span>
                  <motion.span className="faq-plus" animate={{ rotate: isOpen ? 45 : 0 }} aria-hidden="true"><Plus size={20} /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
