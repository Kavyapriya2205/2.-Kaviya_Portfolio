import { useState } from 'react';
import { ArrowRight, ChevronRight, ExternalLink, Github, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/resumeData';
import { Reveal, SectionTitle, TiltCard } from '../components/EditorialDecor';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack Web' },
  { id: 'ai', label: 'AI & Multimodal' },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const visibleProjects =
    activeTab === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <Reveal delay={60}>
      <section id="projects" className="neon-section">
        <div className="neon-container">
          <SectionTitle title="Projects" align="center" />

          <div className="portfolio-filter-tabs" role="tablist" aria-label="Project Categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeTab === cat.id}
                className={`portfolio-tab-btn ${activeTab === cat.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="projects-alternating-list">
            {visibleProjects.map((project, index) => {
              const originalIndex = PROJECTS.findIndex((p) => p.id === project.id);
              const isReversed = index % 2 === 1;
              const isVet = project.id === 'vetassist-ai';

              return (
                <article
                  key={project.id}
                  className={`project-alt-row ${isReversed ? 'project-alt-row--reversed' : ''}`}
                >
                  <div className="project-alt-info">
                    <span className="project-kicker">Project {originalIndex + 1}</span>
                    <h3 className="project-alt-title">{project.title}</h3>
                    <p className="project-alt-subtitle">{project.subtitle}</p>
                    <p className="project-alt-desc">{project.shortDesc}</p>

                    <div className="project-tech-row">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-alt-actions">
                      <button
                        type="button"
                        className="project-read-more"
                        onClick={() => setSelectedProject(project)}
                      >
                        <ArrowRight size={15} />
                        <span>Read more</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-github-link"
                        >
                          <Github size={14} />
                          <span>GitHub</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-alt-media">
                    <div
                      className={`project-frame-wrap ${
                        isReversed ? '' : 'project-frame-wrap--right'
                      } ${isVet ? 'project-frame-wrap--purple' : ''}`}
                    >
                      <TiltCard
                        className="project-preview-screen"
                        onClick={() => setSelectedProject(project)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Explore ${project.title} details`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedProject(project);
                          }
                        }}
                        intensity={4}
                      >
                        <div className="project-screen-header">
                          <div className="screen-window-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                          </div>
                          <span className="screen-window-badge">
                            {isVet ? 'IEEE ICAAIC 2025' : 'Full-Stack'}
                          </span>
                        </div>

                        <div className="project-screen-mock-grid">
                          {isVet ? (
                            <>
                              <div className="mock-module-card">
                                <strong>Python &amp; NLP</strong>
                                <span>Text &amp; Image Analysis</span>
                              </div>
                              <div className="mock-module-card">
                                <strong>LLMs &amp; BLIP</strong>
                                <span>Multimodal Symptom AI</span>
                              </div>
                              <div className="mock-module-card">
                                <strong>Triage Classification</strong>
                                <span>Risk-Based Guidance</span>
                              </div>
                              <div className="mock-module-card">
                                <strong>Clinic Guidance</strong>
                                <span>Context-Aware Care</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="mock-module-card">
                                <strong>Java JDBC</strong>
                                <span>MySQL Integration</span>
                              </div>
                              <div className="mock-module-card">
                                <strong>CRUD Operations</strong>
                                <span>Automated Scheduling</span>
                              </div>
                              <div className="mock-module-card">
                                <strong>React.js Dashboard</strong>
                                <span>Data Visualization</span>
                              </div>
                              <div className="mock-module-card">
                                <strong>Git &amp; GitHub</strong>
                                <span>Version Control</span>
                              </div>
                            </>
                          )}
                        </div>

                        <div className="project-screen-footer">
                          <span>{project.highlight}</span>
                          <ChevronRight size={15} />
                        </div>
                      </TiltCard>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="portfolio-view-all-wrap">
            {activeTab !== 'all' ? (
              <button
                type="button"
                className="btn-neon btn-neon--gradient"
                onClick={() => setActiveTab('all')}
              >
                View all
              </button>
            ) : (
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon btn-neon--gradient"
              >
                <span>View all on GitHub</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {selectedProject && (
          <div
            className="neon-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <div className="neon-modal" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="neon-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>

              <span className="modal-badge">Project Details</span>
              <h3 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h3>
              <p className="modal-subtitle">{selectedProject.subtitle}</p>
              <p className="modal-body">{selectedProject.fullDesc}</p>

              <div className="modal-section">
                <h4>Key Details</h4>
                <ul>
                  {selectedProject.functionalities.map((fn) => (
                    <li key={fn}>{fn}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-highlight">
                <strong>Highlight:</strong> {selectedProject.highlight}
              </div>

              <div className="modal-tech-list">
                {selectedProject.technologies.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="modal-actions">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-neon btn-neon--gradient"
                  >
                    <Github size={16} />
                    <span>View on GitHub</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {PROJECTS.length > 1 && (
                  <button
                    type="button"
                    className="btn-neon btn-neon--outline"
                    onClick={() => {
                      const nextIdx =
                        (PROJECTS.findIndex((p) => p.id === selectedProject.id) + 1) % PROJECTS.length;
                      setSelectedProject(PROJECTS[nextIdx]);
                    }}
                  >
                    <span>Next Project</span>
                    <ChevronRight size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </Reveal>
  );
}
