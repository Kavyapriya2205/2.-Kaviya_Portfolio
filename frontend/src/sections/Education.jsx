import { EDUCATION } from '../data/resumeData';
import { SectionTitle } from '../components/EditorialDecor';

export default function Education() {
  return (
    <section id="education" className="neon-panel-card">
      <SectionTitle title="Education" align="left" />

      <div className="education-timeline">
        {EDUCATION.map((item) => (
          <div key={item.degree} className="education-node">
            <div className="education-node-dot" aria-hidden="true" />
            <div className="education-node-header">
              <h4>{item.degree}</h4>
              <span className="education-period">{item.period}</span>
            </div>
            <p className="education-school">{item.institution}</p>
            {item.detail && <p className="education-detail">{item.detail}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
