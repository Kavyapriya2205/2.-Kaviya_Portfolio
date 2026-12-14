import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About Me' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="neon-navbar">
      <div className="neon-navbar-inner">
        <a href="#hero" className="brand-logo" aria-label="Kaviya C Home">
          <svg
            className="brand-monogram-svg"
            viewBox="0 0 40 40"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="kcNavGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F4EDED" />
                <stop offset="55%" stopColor="#FF6B5B" />
                <stop offset="100%" stopColor="#FF6B5B" />
              </linearGradient>
            </defs>
            <rect
              x="2"
              y="2"
              width="36"
              height="36"
              rx="9"
              fill="#14213D"
              stroke="url(#kcNavGrad)"
              strokeWidth="2.2"
            />
            <text
              x="20"
              y="25.5"
              textAnchor="middle"
              fill="url(#kcNavGrad)"
              fontFamily="Outfit, sans-serif"
              fontWeight="900"
              fontSize="16"
            >
              KC
            </text>
          </svg>
          <span>{PROFILE.name}</span>
        </a>

        <nav className="neon-nav-links" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="neon-nav-right">
          <a href="#contact" className="btn-neon btn-neon--gradient nav-contact-btn">
            Contact
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav
        className={`mobile-nav-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile Navigation"
      >
        {NAV_LINKS.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#education" onClick={() => setMenuOpen(false)}>
          Education
        </a>
        <a href="#certifications" onClick={() => setMenuOpen(false)}>
          Certifications
        </a>
        <a
          href={PROFILE.resumePath}
          download="Kaviya_C_Resume.pdf"
          onClick={() => setMenuOpen(false)}
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
