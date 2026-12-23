import { useState } from 'react';
import { BrainCircuit, Code2, Server, Sparkles } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { PortfolioData, SkillItem } from '../types/portfolio';
import './Skills.css';

interface SkillsProps {
  skills: PortfolioData['skills'];
}

function getCategoryIcon(category: SkillItem['category']) {
  switch (category) {
    case 'Frontend':
      return <Code2 size={18} aria-hidden="true" />;
    case 'Backend':
      return <Server size={18} aria-hidden="true" />;
    case 'AI & Technology':
      return <BrainCircuit size={18} aria-hidden="true" />;
  }
}

export function Skills({ skills }: SkillsProps) {
  const { ref, isVisible } = useReveal();
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillItem['category']>('All');

  const visibleItems =
    selectedCategory === 'All'
      ? skills.items
      : skills.items.filter((item) => item.category === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className={`container skills-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="skills__header-row">
          <div className="section-header">
            <span className="section-eyebrow">{skills.eyebrow}</span>
            <h2 className="section-title">{skills.heading}</h2>
            <p className="section-subtitle skills__subtitle">{skills.subtitle}</p>
          </div>

          <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              className={`skills__filter-btn ${selectedCategory === 'All' ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >
              All ({skills.items.length})
            </button>
            {skills.categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`skills__filter-btn ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="skills__grid">
          {visibleItems.map((skill) => (
            <article
              key={skill.name}
              className={`skill-card ${skill.accent ? 'skill-card--accent' : ''}`}
            >
              <div className="skill-card__top">
                <span className="skill-card__icon">{getCategoryIcon(skill.category)}</span>
                <span className="skill-card__category">{skill.category}</span>
              </div>

              <h3 className="skill-card__title">
                {skill.name}
                {skill.accent && (
                  <Sparkles
                    size={15}
                    className="skill-card__core-icon"
                    aria-label="Core project technology"
                  />
                )}
              </h3>

              <p className="skill-card__desc">{skill.description}</p>

              {/* Visual accent bar without fabricated proficiency percentages */}
              <div className="skill-card__bar" aria-hidden="true">
                <span className="skill-card__bar-fill" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
