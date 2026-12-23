import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks } from '../../Data/site';
import { WA, waLink } from '../../lib/wa';
import ThemeToggle from '../Theme/ThemeToggle';
import Logo from '../UI/Logo';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  const isActive = (to) => (to.startsWith('/#') ? false : pathname === to);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap nav-row">
        <Link to="/" className="nav-logo" aria-label="Deeniverse home">
          <Logo />
        </Link>

        <nav className="nav-links" aria-label="Main">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className={isActive(l.to) ? 'active' : ''}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <a className="btn btn-blue nav-cta" href={waLink(WA.trial)} target="_blank" rel="noopener noreferrer">
            Book a free trial
          </a>
          <button
            className={`menu-btn ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav-drawer"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((l, i) => (
              <motion.div key={l.to} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                <Link to={l.to}>{l.label}</Link>
              </motion.div>
            ))}
            <a className="btn btn-orange" href={waLink(WA.trial)} target="_blank" rel="noopener noreferrer">
              Book a free trial
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
