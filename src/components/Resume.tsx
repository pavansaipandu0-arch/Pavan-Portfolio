import { CheckCircle2, Download, Eye, FileText } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { PortfolioData } from '../types/portfolio';
import './Resume.css';

interface ResumeProps {
  resume: PortfolioData['resume'];
  fullName: string;
  brandName: string;
}

export function Resume({ resume, fullName, brandName }: ResumeProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="resume" className="section">
      <div className={`container resume-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="resume__card">
          <div className="resume__info">
            <span className="section-eyebrow">{resume.eyebrow}</span>
            <h2 className="section-title">{resume.heading}</h2>
            <p className="resume__desc">{resume.description}</p>

            <ul className="resume__highlights">
              {resume.highlights.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="resume__actions">
              <a
                href={resume.filePath}
                download={resume.fileName}
                className="btn btn--primary"
              >
                <Download size={18} aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
              <a
                href={resume.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <Eye size={18} aria-hidden="true" />
                <span>Preview PDF</span>
              </a>
            </div>
          </div>

          {/* Resume Document Visual Preview Card */}
          <div className="resume__preview" aria-label="Resume document preview card">
            <div className="resume__sheet">
              <div className="resume__sheet-header">
                <div className="resume__sheet-icon">
                  <FileText size={20} aria-hidden="true" />
                </div>
                <div>
                  <span className="resume__sheet-name">{fullName}</span>
                  <span className="resume__sheet-brand">{brandName} • PDF Document</span>
                </div>
              </div>

              <div className="resume__sheet-divider" />

              <div className="resume__sheet-section">
                <span className="resume__sheet-label">Education</span>
                <p>Pursuing Diploma — KIET Group of Institutions and Technology</p>
              </div>

              <div className="resume__sheet-section">
                <span className="resume__sheet-label">Experience</span>
                <p>Fresher</p>
              </div>

              <div className="resume__sheet-section">
                <span className="resume__sheet-label">Featured Project</span>
                <p>CityPlus-AI (React.js, TypeScript, Python, Machine Learning, AI Tools)</p>
              </div>

              <div className="resume__sheet-footer">
                <code>{resume.fileName}</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
