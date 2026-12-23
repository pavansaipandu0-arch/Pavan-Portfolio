import { useReveal } from '../hooks/useReveal';
import type { PortfolioData } from '../types/portfolio';
import './Process.css';

interface ProcessProps {
  process: PortfolioData['process'];
}

export function Process({ process }: ProcessProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="process" className="section section--offwhite">
      <div className={`container process-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <span className="section-eyebrow">{process.eyebrow}</span>
          <h2 className="section-title">{process.heading}</h2>
          <p className="section-subtitle process__subtitle">{process.subtitle}</p>
        </div>

        <ol className="process__grid">
          {process.steps.map((step) => (
            <li key={step.stepNumber} className="process-step">
              <div className="process-step__head">
                <span className="process-step__number">{step.stepNumber}</span>
                <span className="process-step__line" aria-hidden="true" />
              </div>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
