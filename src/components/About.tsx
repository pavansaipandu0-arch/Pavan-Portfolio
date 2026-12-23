import { Award, BookOpen, Briefcase, Code2, FolderKanban, Layers, Sparkles, UserCheck } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { PortfolioData } from '../types/portfolio';
import './About.css';

interface AboutProps {
  about: PortfolioData['about'];
  projectsCount: number;
  skillsCount: number;
  certificatesCount: number;
}

export function About({ about, projectsCount, skillsCount, certificatesCount }: AboutProps) {
  const { ref, isVisible } = useReveal();

  const stats = [
    {
      value: String(projectsCount).padStart(2, '0'),
      label: 'Projects Built',
      sublabel: 'Featured: CityPlus-AI',
      icon: <FolderKanban size={18} aria-hidden="true" />,
      accent: true,
    },
    {
      value: String(skillsCount).padStart(2, '0'),
      label: 'Technologies',
      sublabel: 'Frontend, Backend & AI',
      icon: <Code2 size={18} aria-hidden="true" />,
      accent: false,
    },
    {
      value: String(certificatesCount).padStart(2, '0'),
      label: 'Certificates',
      sublabel: certificatesCount > 0 ? 'Verified credentials' : 'Coming soon • In progress',
      icon: <Layers size={18} aria-hidden="true" />,
      accent: false,
    },
    {
      value: '00',
      label: 'Years Experience',
      sublabel: 'Fresher • Ready to learn',
      icon: <Briefcase size={18} aria-hidden="true" />,
      accent: true,
    },
  ];

  return (
    <section id="about" className="section section--offwhite">
      <div className={`container about-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        {/* Numeric Stats Bar at Top of About Section */}
        <div className="about-stats" aria-label="Portfolio overview numbers">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`about-stat-card ${stat.accent ? 'about-stat-card--accent' : ''}`}
            >
              <div className="about-stat-card__top">
                <span className="about-stat-card__value">{stat.value}</span>
                <span className="about-stat-card__icon">{stat.icon}</span>
              </div>
              <span className="about-stat-card__label">{stat.label}</span>
              <span className="about-stat-card__sublabel">{stat.sublabel}</span>
            </div>
          ))}
        </div>

        <div className="about__grid">
          <div className="about__content">
            <div className="section-header">
              <span className="section-eyebrow">{about.eyebrow}</span>
              <h2 className="section-title">{about.heading}</h2>
            </div>

            <div className="about__paragraphs">
              {about.summaryParagraphs.map((paragraph, index) => (
                <p key={index} className="about__paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about__status-banner">
              <UserCheck size={20} className="about__status-icon" aria-hidden="true" />
              <div>
                <strong>Fresher Status:</strong> Currently pursuing my diploma with no formal
                industry work experience yet — dedicated to continuous learning, clean engineering,
                and real project building.
              </div>
            </div>
          </div>

          <aside className="about__card" aria-label="Personal summary highlights">
            <div className="about__card-header">
              <span className="about__card-badge">Profile Snapshot</span>
              <Sparkles size={18} aria-hidden="true" />
            </div>

            <dl className="about__highlights">
              {about.highlights.map((item) => (
                <div key={item.label} className="about__highlight-item">
                  <dt className="about__highlight-label">{item.label}</dt>
                  <dd className="about__highlight-value">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="about__card-pillars">
              <div className="about__pillar">
                <BookOpen size={17} aria-hidden="true" />
                <span>Diploma Engineering</span>
              </div>
              <div className="about__pillar">
                <Briefcase size={17} aria-hidden="true" />
                <span>PS Webworks Brand</span>
              </div>
              <div className="about__pillar">
                <Award size={17} aria-hidden="true" />
                <span>CityPlus-AI Builder</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
