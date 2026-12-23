import { Brain, Code, Cpu, Globe, Layers } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { IndustryItem, PortfolioData } from '../types/portfolio';
import './Industries.css';

interface IndustriesProps {
  industries: PortfolioData['industries'];
}

function renderIndustryIcon(iconName: IndustryItem['iconName']) {
  switch (iconName) {
    case 'globe':
      return <Globe size={22} aria-hidden="true" />;
    case 'brain':
      return <Brain size={22} aria-hidden="true" />;
    case 'cpu':
      return <Cpu size={22} aria-hidden="true" />;
    case 'code':
      return <Code size={22} aria-hidden="true" />;
    case 'layers':
      return <Layers size={22} aria-hidden="true" />;
  }
}

export function Industries({ industries }: IndustriesProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="industries" className="section">
      <div className={`container industries-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header section-header--center">
          <span className="section-eyebrow">{industries.eyebrow}</span>
          <h2 className="section-title">{industries.heading}</h2>
          <p className="section-subtitle">{industries.subtitle}</p>
        </div>

        <div className="industries__grid">
          {industries.items.map((item) => (
            <article key={item.id} className="industry-card">
              <div className="industry-card__icon">{renderIndustryIcon(item.iconName)}</div>
              <h3 className="industry-card__title">{item.title}</h3>
              <p className="industry-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
