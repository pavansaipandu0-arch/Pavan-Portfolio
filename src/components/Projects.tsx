import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { PortfolioData, ProjectItem } from '../types/portfolio';
import './Projects.css';

interface ProjectsProps {
  projects: PortfolioData['projects'];
}

const COMING_SOON_SLOTS = [
  {
    id: 'coming-soon-1',
    slotLabel: 'Project 02',
    title: 'Upcoming Project',
    subtitle: 'Currently in development',
    description:
      'A new full-stack web application is being planned and built. Details, tech stack, and preview will appear here once ready.',
  },
  {
    id: 'coming-soon-2',
    slotLabel: 'Project 03',
    title: 'AI & ML Build',
    subtitle: 'Coming Soon',
    description:
      'An upcoming Python and AI-powered project exploring practical machine learning tools and clean React interfaces.',
  },
];

export function Projects({ projects }: ProjectsProps) {
  const { ref, isVisible } = useReveal();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  // Show coming-soon slots only while there are fewer than 3 published projects
  const emptySlotsCount = Math.max(0, 3 - projects.items.length);
  const visibleComingSoon = COMING_SOON_SLOTS.slice(0, emptySlotsCount);

  return (
    <section id="projects" className="section section--offwhite">
      <div className={`container projects-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="projects__header">
          <div className="section-header">
            <span className="section-eyebrow">{projects.eyebrow}</span>
            <h2 className="section-title">{projects.heading}</h2>
            <p className="section-subtitle projects__subtitle">{projects.subtitle}</p>
          </div>

          <div className="projects__count-pill">
            <Sparkles size={14} aria-hidden="true" />
            <span>
              {String(projects.items.length).padStart(2, '0')} Live • More Coming Soon
            </span>
          </div>
        </div>

        <div className="projects__grid">
          {projects.items.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View detailed information for ${project.name}`}
            >
              <div className="project-card__media">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="project-card__image"
                  loading="lazy"
                />
                <span className="project-card__status">{project.status}</span>
                {project.featured && (
                  <span className="project-card__featured-badge">Featured</span>
                )}
              </div>

              <div className="project-card__body">
                <div className="project-card__heading-row">
                  <div>
                    <h3 className="project-card__title">{project.name}</h3>
                    <p className="project-card__tagline">{project.tagline}</p>
                  </div>
                  <span className="project-card__open-icon" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                <p className="project-card__desc">{project.description}</p>

                <ul className="project-card__features" aria-label="Main features">
                  {project.features.slice(0, 2).map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-card__tech-list" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-card__tech">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__footer">
                  <span className="project-card__details-cta">
                    <Layers size={14} aria-hidden="true" />
                    <span>View Project Details</span>
                  </span>

                  <div className="project-card__links" onClick={(e) => e.stopPropagation()}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__link-btn"
                      >
                        <Github size={13} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__link-btn project-card__link-btn--accent"
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Honest Coming Soon Cards */}
          {visibleComingSoon.map((slot) => (
            <article key={slot.id} className="project-card project-card--soon" aria-label={`${slot.title} — Coming Soon`}>
              <div className="project-card__soon-top">
                <span className="project-card__soon-pill">
                  <span className="project-card__soon-dot" aria-hidden="true" />
                  Coming Soon
                </span>
                <span className="project-card__soon-slot">{slot.slotLabel}</span>
              </div>

              <div className="project-card__soon-center">
                <div className="project-card__soon-icon">
                  <Clock size={24} aria-hidden="true" />
                </div>
                <h3 className="project-card__soon-title">{slot.title}</h3>
                <p className="project-card__soon-subtitle">{slot.subtitle}</p>
                <p className="project-card__soon-desc">{slot.description}</p>
              </div>

              <div className="project-card__soon-footer">
                <span>In Progress • PS Webworks</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="project-modal__backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal__header">
              <div>
                <span className="project-modal__badge">{selectedProject.status}</span>
                <h3 id="project-modal-title" className="project-modal__title">
                  {selectedProject.name}
                </h3>
                <p className="project-modal__tagline">{selectedProject.tagline}</p>
              </div>
              <button
                type="button"
                className="project-modal__close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="project-modal__content">
              <div className="project-modal__image-wrap">
                <img src={selectedProject.image} alt={selectedProject.imageAlt} />
              </div>

              <div className="project-modal__block">
                <h4>Overview</h4>
                <p>{selectedProject.description}</p>
              </div>

              <div className="project-modal__block">
                <h4>Development Information</h4>
                <p>{selectedProject.developmentInfo}</p>
              </div>

              <div className="project-modal__block">
                <h4>Main Features</h4>
                <ul className="project-modal__features">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-modal__block">
                <h4>Technologies Used</h4>
                <div className="project-modal__techs">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="project-card__tech">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-modal__actions">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--dark"
                  >
                    <Github size={17} aria-hidden="true" />
                    <span>View GitHub Repository</span>
                  </a>
                ) : null}

                {selectedProject.liveDemoUrl ? (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    <ExternalLink size={17} aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                ) : null}

                {!selectedProject.githubUrl && !selectedProject.liveDemoUrl && (
                  <p className="project-modal__pending-note">
                    Repository and live demo links can be added in{' '}
                    <code>src/data/portfolioData.ts</code> whenever published.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
