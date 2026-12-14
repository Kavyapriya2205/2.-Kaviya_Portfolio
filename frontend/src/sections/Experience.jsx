import { useState } from 'react';
import { Calendar, ChevronDown, ChevronRight } from 'lucide-react';
import { EXPERIENCE, SKILL_GROUPS } from '../data/resumeData';
import { Reveal, SectionTitle } from '../components/EditorialDecor';

function TechBrandIcon({ name }) {
  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <path
            d="M23.8 5C14.8 5 15.4 8.9 15.4 8.9l.01 4.1h8.6v1.2H12S6 13.5 6 22.8s5.2 9 5.2 9h3.1v-4.3s-.17-5.2 5.1-5.2h8.8s4.9.08 4.9-4.8V9.7S33.9 5 23.8 5zm-4.8 2.8a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z"
            fill="#3776ab"
          />
          <path
            d="M24.2 43c9 0 8.4-3.9 8.4-3.9l-.01-4.1h-8.6v-1.2H36s6 .7 6-8.6-5.2-9-5.2-9h-3.1v4.3s.17 5.2-5.1 5.2h-8.8s-4.9-.08-4.9 4.8v7.8S14.1 43 24.2 43zm4.8-2.8a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2z"
            fill="#ffd343"
          />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="5" fill="#f7df1e" />
          <text
            x="24"
            y="34"
            textAnchor="middle"
            fill="#111827"
            fontFamily="Outfit, sans-serif"
            fontWeight="900"
            fontSize="18"
          >
            JS
          </text>
        </svg>
      );
    case 'HTML':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <path d="M9 6h30l-2.7 30.8L24 41l-12.3-4.2L9 6z" fill="#e34f26" />
          <path d="M24 9v29l9.8-3.4L36 9H24z" fill="#ef652a" />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Outfit, sans-serif"
            fontWeight="900"
            fontSize="15"
          >
            5
          </text>
        </svg>
      );
    case 'CSS':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <path d="M9 6h30l-2.7 30.8L24 41l-12.3-4.2L9 6z" fill="#1572b6" />
          <path d="M24 9v29l9.8-3.4L36 9H24z" fill="#33a9dc" />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Outfit, sans-serif"
            fontWeight="900"
            fontSize="15"
          >
            3
          </text>
        </svg>
      );
    case 'React.js':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="#61dafb" />
          <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="#61dafb" strokeWidth="2.2" />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7"
            fill="none"
            stroke="#61dafb"
            strokeWidth="2.2"
            transform="rotate(60 24 24)"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7"
            fill="none"
            stroke="#61dafb"
            strokeWidth="2.2"
            transform="rotate(120 24 24)"
          />
        </svg>
      );
    case 'Django':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="9" fill="#092e20" stroke="#44b78b" strokeWidth="2" />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#44b78b"
            fontFamily="Outfit, sans-serif"
            fontWeight="900"
            fontSize="16"
          >
            dj
          </text>
        </svg>
      );
    case 'REST APIs':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <rect x="5" y="9" width="38" height="30" rx="8" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#22d3ee"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="12"
          >
            API
          </text>
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <ellipse cx="24" cy="13" rx="13" ry="5" fill="#00758f" />
          <path d="M11 13v20c0 2.8 5.8 5 13 5s13-2.2 13-5V13" fill="none" stroke="#00758f" strokeWidth="2.4" />
          <path d="M11 23c0 2.8 5.8 5 13 5s13-2.2 13-5" fill="none" stroke="#f29111" strokeWidth="2.2" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <path d="M24 6c6 8 9 15 9 21 0 6-4 10-9 13-5-3-9-7-9-13 0-6 3-13 9-21z" fill="#47a248" />
          <line x1="24" y1="22" x2="24" y2="43" stroke="#a3e635" strokeWidth="2" />
        </svg>
      );
    case 'Streamlit':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <polygon points="24,10 38,20 33,36 15,36 10,20" fill="#ff4b4b" />
          <circle cx="24" cy="24" r="5" fill="#ffffff" />
        </svg>
      );
    case 'LLMs':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill="#312e81" stroke="#a855f7" strokeWidth="2.2" />
          <circle cx="17" cy="20" r="2.6" fill="#22d3ee" />
          <circle cx="31" cy="20" r="2.6" fill="#22d3ee" />
          <circle cx="24" cy="30" r="2.6" fill="#f472b6" />
          <path d="M17 20l14 0M17 20l7 10M31 20l-7 10" stroke="#c084fc" strokeWidth="1.8" />
        </svg>
      );
    case 'NLP':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <rect x="7" y="10" width="34" height="24" rx="7" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="2" />
          <path d="M16 34l-4 7 9-7" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="2" />
          <line x1="14" y1="19" x2="34" y2="19" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="14" y1="25" x2="27" y2="25" stroke="#a78bfa" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <rect x="11" y="11" width="26" height="26" rx="5" transform="rotate(45 24 24)" fill="#f05032" />
          <circle cx="24" cy="18" r="2.8" fill="#ffffff" />
          <circle cx="24" cy="30" r="2.8" fill="#ffffff" />
          <circle cx="30" cy="24" r="2.8" fill="#ffffff" />
          <path d="M24 18v12M24 20l6 4" stroke="#ffffff" strokeWidth="2.2" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
          <path
            d="M24 12a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12z"
            fill="#f8fafc"
          />
        </svg>
      );
    case 'VS Code':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <path d="M34 7l7 3.5v27L34 41l-18-13.5 18-20.5z" fill="#007acc" />
          <path d="M10 17l6-3 18 20-6 3L10 17z" fill="#38bdf8" />
          <path d="M10 31l6 3 18-20-6-3-18 20z" fill="#0284c7" />
        </svg>
      );
    case 'Postman':
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="17" fill="#ff6c37" />
          <path d="M16 28l12-12 4 4-12 12-6 2 2-6z" fill="#ffffff" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#22d3ee"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="14"
          >
            {name.slice(0, 2).toUpperCase()}
          </text>
        </svg>
      );
  }
}

export default function Experience() {
  const [expanded, setExpanded] = useState(true);

  const allTechs = SKILL_GROUPS.flatMap((g) => g.items);

  return (
    <Reveal delay={60}>
      <section id="experience" className="neon-section">
        <div className="neon-container">
          <SectionTitle title="Experience" align="center" />

          <div className="tech-icons-showcase" aria-label="Technical Skills Icons">
            {allTechs.map((tech) => (
              <div key={tech} className="tech-icon-item">
                <div className="tech-icon-emblem">
                  <TechBrandIcon name={tech} />
                </div>
                <span className="tech-icon-label">{tech}</span>
              </div>
            ))}
          </div>

          <div className="exp-internship-card">
            <div>
              {EXPERIENCE.map((exp) => (
                <div key={exp.company} className="exp-timeline-track">
                  <span className="exp-timeline-dot" aria-hidden="true" />
                  <span className="exp-type-pill">{exp.type}</span>
                  <h3 className="exp-role-heading">{exp.role}</h3>
                  <p className="exp-company-meta">
                    {exp.company} &nbsp;|&nbsp;{' '}
                    <Calendar size={13} style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
                    {exp.duration}
                  </p>

                  {expanded && (
                    <ul className="exp-responsibilities animate-fade-up">
                      {exp.responsibilities.map((resp) => (
                        <li key={resp}>{resp}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <button
                type="button"
                className="btn-toggle-inline"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
              >
                <span>{expanded ? 'Hide Responsibilities' : 'Show Responsibilities'}</span>
                {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
            </div>

            <div className="exp-collage-preview" aria-hidden="true">
              <div className="exp-mini-shot exp-mini-shot--highlight">
                <span>10+ Responsive UI Components</span>
                <small>HTML &bull; CSS &bull; JavaScript &bull; React</small>
              </div>
              <div className="exp-mini-shot">
                <span>Backend REST APIs</span>
                <small>Frontend Logic Integration</small>
              </div>
              <div className="exp-mini-shot">
                <span>Agile &amp; Version Control</span>
                <small>Git &amp; GitHub</small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
