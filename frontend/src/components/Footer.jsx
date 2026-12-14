import { FileDown, Github, Heart, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

export default function Footer() {
  return (
    <footer className="neon-footer">
      <div className="neon-footer-inner">
        <a href="#hero" className="brand-logo" aria-label="Back to top">
          <svg
            className="brand-monogram-svg"
            viewBox="0 0 40 40"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="kcFooterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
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
              stroke="url(#kcFooterGrad)"
              strokeWidth="2.2"
            />
            <text
              x="20"
              y="25.5"
              textAnchor="middle"
              fill="url(#kcFooterGrad)"
              fontFamily="Outfit, sans-serif"
              fontWeight="900"
              fontSize="16"
            >
              KC
            </text>
          </svg>
          <span>{PROFILE.name}</span>
        </a>

        <div className="footer-copy">
          <span className="footer-thankyou">
            Thank you for visiting <Heart size={12} color="#FF6B5B" />
          </span>
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </span>
        </div>

        <div className="footer-social-grid">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-sq"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-sq"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="footer-social-sq"
            aria-label="Email"
            title="Email"
          >
            <Mail size={16} />
          </a>
          <a
            href={PROFILE.resumePath}
            download="Kaviya_C_Resume.pdf"
            className="footer-social-sq"
            aria-label="Download Resume"
            title="Download Resume"
          >
            <FileDown size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
