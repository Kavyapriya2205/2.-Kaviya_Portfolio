import { SKILL_GROUPS } from '../data/resumeData';
import { Reveal, SectionTitle } from '../components/EditorialDecor';

export default function AdventureMap() {
  return (
    <Reveal delay={60}>
      <section id="adventure-map" className="neon-section" aria-label="Skill Summary">
        <div className="neon-container">
          <SectionTitle title="Skill Overview" align="center" />

          <div className="workflow-stages-grid">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="workflow-stage-tile">
                <h3>{group.category}</h3>
                <p>{group.items.join(', ')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
