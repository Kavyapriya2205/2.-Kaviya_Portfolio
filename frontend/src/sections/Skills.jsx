import { useState } from 'react';
import { ChevronDown, ChevronRight, Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/resumeData';
import { Reveal, SectionTitle, TiltCard } from '../components/EditorialDecor';

const CATEGORY_ICONS = {
  'Programming Languages': Code2,
  'Web Development': Globe,
  'Backend & Database Technologies': Database,
  'Tools & Platforms': Wrench,
  'AI & Emerging Technologies': Cpu,
};

export default function Skills() {
  const [showAll, setShowAll] = useState(true);

  return (
    <Reveal delay={60}>
      <section id="services" className="neon-section">
        <div id="skills" />
        <div className="neon-container">
          <SectionTitle title="Technical Skills" align="center" />

          {showAll && (
            <div className="services-neon-grid animate-fade-up">
              {SKILL_GROUPS.map((group) => {
                const Icon = CATEGORY_ICONS[group.category] || Code2;
                return (
                  <TiltCard key={group.category} className="service-neon-card" intensity={4}>
                    <div className="service-card-head">
                      <span className="service-icon-badge" aria-hidden="true">
                        <Icon size={22} />
                      </span>
                      <h3 className="service-card-title">{group.category}</h3>
                    </div>

                    <p className="service-card-desc">{group.items.join(' • ')}</p>

                    <div className="service-pills-row">
                      {group.items.map((skill) => (
                        <span key={skill} className="service-tech-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn-toggle-inline"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
            >
              <span>{showAll ? 'Hide Skills' : 'View Skills'}</span>
              {showAll ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
