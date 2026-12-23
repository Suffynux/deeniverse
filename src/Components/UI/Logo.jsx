import React from 'react';
import logoLight from '../../assets/images/logo-light.png';
import logoDark from '../../assets/images/logo-dark.png';

// Both variants are rendered and CSS shows the one matching the theme,
// so a theme switch never waits on an image load. `onDark` forces the
// white-lettered variant for always-dark surfaces like the footer.
export default function Logo({ onDark = false, className = '' }) {
  const alt = 'Deeniverse, Allah the Eternal Refuge';
  if (onDark) return <img src={logoDark} alt={alt} className={`logo ${className}`} />;
  return (
    <span className={`logo-swap ${className}`}>
      <img src={logoLight} alt={alt} className="logo logo-for-light" />
      <img src={logoDark} alt="" aria-hidden="true" className="logo logo-for-dark" />
    </span>
  );
}
