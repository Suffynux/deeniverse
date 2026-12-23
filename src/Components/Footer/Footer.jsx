import React from 'react';
import { Link } from 'react-router-dom';
import { WA, WA_DISPLAY, waLink } from '../../lib/wa';
import Logo from '../UI/Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo onDark className="foot-logo" />
            <p>Authentic Quran and Sunnah education for sisters and children, in English and Urdu, for learners worldwide.</p>
          </div>
          <div>
            <h4>Programmes</h4>
            <ul>
              <li><Link to="/#programmes">Basic Qaida with Tajweed</Link></li>
              <li><Link to="/#programmes">Nazrah Quran</Link></li>
              <li><Link to="/#programmes">Tajweed-ul-Quran</Link></li>
              <li><Link to="/#programmes">Masnoon Duas &amp; Namaz</Link></li>
              <li><Link to="/#programmes">Tarjuma, Tafsir and Fahm</Link></li>
            </ul>
          </div>
          <div>
            <h4>Institute</h4>
            <ul>
              <li><Link to="/#foundation">Our foundation</Link></li>
              <li><Link to="/#paths">For parents</Link></li>
              <li><Link to="/#paths">For sisters</Link></li>
              <li><Link to="/#safety">Safety and trust</Link></li>
              <li><Link to="/#faq">Questions</Link></li>
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/quizzes">Islamic knowledge quiz</Link></li>
              <li><Link to="/prayer-times">Prayer times</Link></li>
              <li><a href={waLink(WA.question)} target="_blank" rel="noopener noreferrer">WhatsApp {WA_DISPLAY}</a></li>
              <li><a href="https://www.instagram.com/deeniverse.official/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-end">
          <span>&copy; {new Date().getFullYear()} Deeniverse. All rights reserved.</span>
          <span>Learn from divine guidance. Live by it. Return its benefit to humanity.</span>
        </div>
      </div>
    </footer>
  );
}
