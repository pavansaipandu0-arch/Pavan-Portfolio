import { Award, Clock, ExternalLink, Sparkles } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { PortfolioData } from '../types/portfolio';
import './Certificates.css';

interface CertificatesProps {
  certificates: PortfolioData['certificates'];
}

export function Certificates({ certificates }: CertificatesProps) {
  const { ref, isVisible } = useReveal();
  const hasCertificates = certificates.items.length > 0;

  return (
    <section id="certificates" className="section">
      <div className={`container cert-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="cert__header">
          <div className="section-header">
            <span className="section-eyebrow">{certificates.eyebrow}</span>
            <h2 className="section-title">{certificates.heading}</h2>
            <p className="section-subtitle cert__subtitle">{certificates.subtitle}</p>
          </div>

          <div className="cert__status-pill">
            <Sparkles size={14} aria-hidden="true" />
            <span>
              {hasCertificates
                ? `${String(certificates.items.length).padStart(2, '0')} Verified`
                : 'Coming Soon • In Progress'}
            </span>
          </div>
        </div>

        {hasCertificates ? (
          <div className="cert__grid">
            {certificates.items.map((cert) => (
              <article key={cert.id} className="cert-card">
                <div className="cert-card__top">
                  <span className="cert-card__icon">
                    <Award size={20} aria-hidden="true" />
                  </span>
                  <span className="cert-card__date">{cert.issueDate}</span>
                </div>
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-card__link"
                  >
                    <span>Verify Certificate</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="cert__grid">
            {certificates.upcomingTracks.map((track) => (
              <article key={track.id} className="cert-card cert-card--soon">
                <div className="cert-card__top">
                  <span className="cert-card__soon-pill">
                    <span className="cert-card__soon-dot" aria-hidden="true" />
                    Coming Soon
                  </span>
                  <span className="cert-card__track">{track.trackLabel}</span>
                </div>

                <div className="cert-card__body">
                  <div className="cert-card__soon-icon">
                    <Award size={22} aria-hidden="true" />
                  </div>
                  <h3 className="cert-card__title">{track.title}</h3>
                  <p className="cert-card__desc">{track.description}</p>
                </div>

                <div className="cert-card__footer">
                  <Clock size={13} aria-hidden="true" />
                  <span>Currently working toward certification</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
