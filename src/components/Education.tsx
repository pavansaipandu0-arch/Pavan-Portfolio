import { Briefcase, GraduationCap } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { PortfolioData } from '../types/portfolio';
import './Education.css';

interface EducationProps {
  data: PortfolioData['educationAndExperience'];
}

export function Education({ data }: EducationProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className="section section--offwhite">
      <div className={`container edu-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">{data.eyebrow}</span>
          <h2 className="section-title">{data.heading}</h2>
          <p className="section-subtitle">{data.subtitle}</p>
        </div>

        <div className="edu__grid">
          <article className="edu-card edu-card--education">
            <div className="edu-card__top">
              <span className="edu-card__icon">
                <GraduationCap size={22} aria-hidden="true" />
              </span>
              <span className="edu-card__badge">{data.education.status}</span>
            </div>

            <h3 className="edu-card__title">{data.education.degree}</h3>
            <p className="edu-card__org">{data.education.institution}</p>
            <p className="edu-card__desc">{data.education.description}</p>
          </article>

          <article className="edu-card edu-card--experience">
            <div className="edu-card__top">
              <span className="edu-card__icon">
                <Briefcase size={22} aria-hidden="true" />
              </span>
              <span className="edu-card__badge edu-card__badge--neutral">
                {data.experience.status}
              </span>
            </div>

            <h3 className="edu-card__title">{data.experience.headline}</h3>
            <p className="edu-card__org">No professional work experience currently</p>
            <p className="edu-card__desc">{data.experience.description}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
