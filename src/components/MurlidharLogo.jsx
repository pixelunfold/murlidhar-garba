import React from 'react';
import logoImage from '../assets/images/murlidhar-logo.png';

/**
 * MurlidharLogo - Renders the official premium logo of Murlidhar Garba Classes with no text.
 */
export default function MurlidharLogo({ className = 'h-14 w-14', showText = false }) {
  return (
    <div className="flex-shrink-0 select-none" id="murlidhar-brand-logo">
      <img
        src={logoImage}
        alt="Murlidhar Garba Classes Logo"
        referrerPolicy="no-referrer"
        className={`object-contain min-w-min ${className}`}
      />
    </div>
  );
}

