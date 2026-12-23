import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import './Footer.css';

interface FooterProps {
  personal: PortfolioData['personal'];
  navigation: PortfolioData['navigation'];
  contact: PortfolioData['contact'];
  footer: PortfolioData['footer'];
}

export function Footer({ personal, navigation, contact, footer }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <a href="#home" className="footer__brand">
              <span className="footer__logo">PS</span>
              <div>
                <span className="footer__name">{personal.fullName}</span>
                <span className="footer__company">{personal.brandName}</span>
              </div>
            </a>
            <p className="footer__tagline">{footer.tagline}</p>
            <p className="footer__edu">
              {personal.education} • {personal.institution}
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Navigation</h3>
            <ul className="footer__links">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#resume">Resume</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Contact &amp; Social</h3>
            <div className="footer__contact-list">
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="footer__contact-item">
                  <Mail size={15} aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              ) : (
                <span className="footer__contact-note">Email: Available upon update</span>
              )}

              {contact.phone ? (
                <a href={`tel:${contact.phone}`} className="footer__contact-item">
                  <Phone size={15} aria-hidden="true" />
                  <span>{contact.phone}</span>
                </a>
              ) : (
                <span className="footer__contact-note">Phone: Available upon update</span>
              )}
            </div>

            {contact.socialLinks.length > 0 && (
              <div className="footer__socials">
                {contact.socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social-pill"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} {footer.copyrightOwner} &amp; {personal.brandName}. Made with{' '}
            <span aria-label="love">❤️</span> and passion for innovation.
          </p>
        </div>
      </div>
    </footer>
  );
}
