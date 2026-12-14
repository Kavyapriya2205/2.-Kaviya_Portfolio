import { ArrowDown, Download, Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { TiltCard } from '../components/EditorialDecor';

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-neon animate-fade-up">
      <div className="hero-watermark" aria-hidden="true">
        DEVELOPER
      </div>

      <div className="neon-container">
        <div className="hero-grid">
          <div>
            <p className="hero-intro-tag">
              I&apos;m <strong>{PROFILE.name}</strong>, a
            </p>
            <h1 className="hero-display-headline" aria-label={`Portfolio of ${PROFILE.name}`}>
              PYTHON
              <br />
              DEVELOPER<span className="hero-cyan-dot" aria-hidden="true" />
            </h1>

            <p className="hero-subheadline">{PROFILE.headline}</p>
            <p className="hero-description">{PROFILE.heroSubtitle}</p>

            <div className="hero-meta-pills">
              <span className="hero-meta-chip">
                <MapPin size={13} />
                <span>{PROFILE.location}</span>
              </span>
              <a href={`mailto:${PROFILE.email}`} className="hero-meta-chip">
                <Mail size={13} />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-chip"
              >
                <Linkedin size={13} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-meta-chip"
              >
                <Github size={13} />
                <span>GitHub</span>
              </a>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-neon btn-neon--gradient"
                onClick={scrollToProjects}
              >
                <span>Previous Projects</span>
                <ArrowDown size={15} />
              </button>

              <a
                href={PROFILE.resumePath}
                download="Kaviya_C_Resume.pdf"
                className="btn-neon btn-neon--outline"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="hero-right-visual">
            <TiltCard className="hero-profile-glow-box" intensity={5}>
              <div className="hero-photo-frame">
                <img
                  src="/assets/profile.jpg"
                  alt={PROFILE.name}
                  className="hero-profile-photo"
                />
              </div>
              <p className="hero-card-name">{PROFILE.name}</p>
              <p className="hero-card-role">{PROFILE.role}</p>

              <div className="hero-card-stats">
                <div className="hero-card-stat-row">
                  <GraduationCap size={15} />
                  <span>B.Tech AI &amp; Data Science (2026)</span>
                </div>
                <div className="hero-card-stat-row">
                  <MapPin size={15} />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="hero-card-stat-row">
                  <Mail size={15} />
                  <span>{PROFILE.email}</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
