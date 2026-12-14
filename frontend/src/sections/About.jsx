import { useState } from 'react';
import { ChevronDown, ChevronRight, Download, Mail } from 'lucide-react';
import { ABOUT, PROFILE } from '../data/resumeData';
import { Reveal, SectionTitle, TiltCard } from '../components/EditorialDecor';

export default function About() {
  const [expanded, setExpanded] = useState(true);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Reveal>
      <section id="about" className="neon-section">
        <div className="neon-container">
          <div className="about-split-grid">
            <div className="cyan-offset-frame">
              <TiltCard className="about-portrait-card" intensity={5}>
                <div className="about-avatar-ring">
                  <img
                    src="/assets/profile.jpg"
                    alt={PROFILE.name}
                    className="about-avatar-photo"
                  />
                </div>
                <h3 className="about-portrait-name">{PROFILE.name}</h3>
                <p className="about-portrait-role">{PROFILE.role}</p>
                <span className="about-portrait-stack">Python &bull; Django &bull; Streamlit &bull; AI</span>
              </TiltCard>
            </div>

            <div className="about-content-col">
              <SectionTitle title="About Me" align="left" />

              <p className="about-summary-text">{ABOUT.summary}</p>

              {expanded && (
                <div className="about-highlights-grid animate-fade-up">
                  {ABOUT.highlights.map((item) => (
                    <div key={item.label} className="about-highlight-item">
                      <span className="about-highlight-label">{item.label}</span>
                      <p className="about-highlight-value">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                className="btn-toggle-inline"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
              >
                <span>{expanded ? 'Show Less' : 'Explore Details'}</span>
                {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>

              <div className="about-cta-row">
                <button
                  type="button"
                  className="btn-neon btn-neon--gradient"
                  onClick={scrollToContact}
                >
                  <Mail size={15} />
                  <span>HIRE ME</span>
                </button>

                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon btn-neon--outline"
                >
                  <Download size={15} />
                  <span>RESUME</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
