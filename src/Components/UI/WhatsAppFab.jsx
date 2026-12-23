import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WA, waLink } from '../../lib/wa';
import { WhatsAppIcon } from './Icons';

const SEEN = 'dv-wa-hint';

// Floating WhatsApp button. Shows a one-time greeting bubble after a short delay.
export default function WhatsAppFab() {
  const [hint, setHint] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN) === '1'; } catch { /* ignore */ }
    if (seen) return;
    const t = setTimeout(() => setHint(true), 6000);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    setHint(false);
    try { sessionStorage.setItem(SEEN, '1'); } catch { /* ignore */ }
  };

  return (
    <div className="wa-fab">
      <AnimatePresence>
        {hint && (
          <motion.div
            className="wa-bubble"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <button type="button" className="wa-bubble-x" onClick={dismiss} aria-label="Dismiss">×</button>
            <b>Assalamu alaikum!</b>
            <span>Questions about classes? We reply on WhatsApp.</span>
          </motion.div>
        )}
      </AnimatePresence>
      <a className="wa-btn" href={waLink(WA.general)} target="_blank" rel="noopener noreferrer" aria-label="Message Deeniverse on WhatsApp" onClick={dismiss}>
        <span className="wa-ring" aria-hidden="true" />
        <WhatsAppIcon />
      </a>
    </div>
  );
}
