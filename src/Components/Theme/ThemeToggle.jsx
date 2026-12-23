import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from './ThemeContext';

// Sun that eclipses into a crescent: one mask circle slides over the disc.
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      <motion.svg viewBox="0 0 24 24" width="22" height="22" animate={{ rotate: dark ? 40 : 90 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }}>
        <mask id="moon-mask">
          <rect width="24" height="24" fill="white" />
          <motion.circle r="9" fill="black" animate={{ cx: dark ? 17 : 30, cy: dark ? 7 : 0 }} transition={{ type: 'spring', stiffness: 160, damping: 16 }} />
        </mask>
        <motion.circle cx="12" cy="12" fill="currentColor" mask="url(#moon-mask)" animate={{ r: dark ? 9 : 5 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }} />
        <motion.g stroke="currentColor" strokeWidth="2" strokeLinecap="round" animate={{ opacity: dark ? 0 : 1, scale: dark ? 0.5 : 1 }} style={{ originX: '12px', originY: '12px' }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="1.5" x2="12" y2="3.5" transform={`rotate(${a} 12 12)`} />
          ))}
        </motion.g>
      </motion.svg>
    </button>
  );
}
