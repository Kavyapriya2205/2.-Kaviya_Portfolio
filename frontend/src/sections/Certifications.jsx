import { useState } from 'react';
import { Award, ChevronDown, ChevronRight, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/resumeData';
import { SectionTitle, TiltCard } from '../components/EditorialDecor';

export default function Certifications() {
  const [showAll, setShowAll] = useState(true);

  return (
    <section id="certifications" className="neon-panel-card">
      <SectionTitle title="Certifications & Achievements" align="left" />

      {showAll && (
        <div className="animate-fade-up">
          <div className="cert-tiles-grid">
            {CERTIFICATIONS.map((cert) => (
              <TiltCard key={cert.title} className="cert-service-tile" intensity={4}>
                <div className="cert-tile-top">
                  <span className="cert-tile-icon" aria-hidden="true">
                    <Award size={14} />
                  </span>
                  <span className="cert-tag">{cert.badge}</span>
                </div>
                <h4>{cert.title}</h4>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-detail">{cert.detail}</p>
              </TiltCard>
            ))}
          </div>

          <div style={{ marginTop: '1.15rem' }}>
            {ACHIEVEMENTS.map((ach) => (
              <TiltCard key={ach.title} className="cert-service-tile" intensity={4}>
                <div className="cert-tile-top">
                  <span className="cert-tile-icon" aria-hidden="true">
                    <Trophy size={14} />
                  </span>
                  <span className="cert-tag">{ach.badge}</span>
                </div>
                <h4>{ach.title}</h4>
                <p className="cert-detail">{ach.detail}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        className="btn-toggle-inline"
        onClick={() => setShowAll((prev) => !prev)}
        aria-expanded={showAll}
      >
        <span>{showAll ? 'Hide Achievements' : 'Explore Achievements'}</span>
        {showAll ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
    </section>
  );
}
