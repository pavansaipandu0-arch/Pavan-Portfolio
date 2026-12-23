import {
  ArrowDownRight,
  Download,
  FileText,
  FolderKanban,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import './Hero.css';

interface HeroProps {
  personal: PortfolioData['personal'];
  contact: PortfolioData['contact'];
  resumePath: string;
  resumeFileName: string;
}

export function Hero({ personal, contact, resumePath, resumeFileName }: HeroProps) {
  const githubLink = contact.socialLinks.find(
    (s) => s.platform.toLowerCase() === 'github' && s.url
  )?.url;
  const linkedinLink = contact.socialLinks.find(
    (s) => s.platform.toLowerCase() === 'linkedin' && s.url
  )?.url;
  const emailHref = contact.email ? `mailto:${contact.email}` : '#contact';

  return (
    <section id="home" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__ambient-glow" aria-hidden="true" />

      <div className="container hero__container">
        {/* Top status strip */}
        <div className="hero__top-bar hero-anim hero-anim--1">
          <div className="hero__status-pill">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{personal.availabilityLabel}</span>
          </div>
          <div className="hero__brand-badge">
            <Sparkles size={14} aria-hidden="true" />
            <span>{personal.brandName}</span>
          </div>
        </div>

        {/* Split Layout: PAVAN KADALI Left, Direct Frameless Photo Right */}
        <div className="hero__split">
          <div className="hero__left">
            <p className="hero__eyebrow hero-anim hero-anim--2">Hi, I&apos;m</p>
            <h1 className="hero__name">
              <span className="hero__name-line hero-anim hero-anim--3">PAVAN</span>
              <span className="hero__name-line hero-anim hero-anim--4">
                <span className="hero__name-accent">KADALI</span>
              </span>
            </h1>

            <p className="hero__role hero-anim hero-anim--5">{personal.roleHeadline}</p>
            <p className="hero__description hero-anim hero-anim--5">{personal.heroDescription}</p>

            {/* Small Social & Quick Action Icon Row with Real Brand Colors */}
            <div className="hero__quick-icons hero-anim hero-anim--6" aria-label="Quick profile links">
              <a
                href={githubLink ?? '#contact'}
                target={githubLink ? '_blank' : undefined}
                rel={githubLink ? 'noopener noreferrer' : undefined}
                className="hero__icon-chip hero__icon-chip--github"
                title={githubLink ? 'GitHub Profile' : 'Add GitHub URL in portfolioData.ts'}
                aria-label="GitHub"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={linkedinLink ?? '#contact'}
                target={linkedinLink ? '_blank' : undefined}
                rel={linkedinLink ? 'noopener noreferrer' : undefined}
                className="hero__icon-chip hero__icon-chip--linkedin"
                title={linkedinLink ? 'LinkedIn Profile' : 'Add LinkedIn URL in portfolioData.ts'}
                aria-label="LinkedIn"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={resumePath}
                download={resumeFileName}
                className="hero__icon-chip hero__icon-chip--resume"
                title="Download Resume PDF"
                aria-label="Download Resume"
              >
                <FileText size={16} aria-hidden="true" />
                <span>Resume</span>
              </a>

              <a
                href={emailHref}
                className="hero__icon-chip hero__icon-chip--email"
                title={contact.email ? `Email ${contact.email}` : 'Add Email in portfolioData.ts'}
                aria-label="Email"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>

            <div className="hero__cta-group hero-anim hero-anim--7">
              <a href="#projects" className="btn btn--primary">
                <FolderKanban size={17} aria-hidden="true" />
                <span>View My Projects</span>
              </a>
              <a href={resumePath} download={resumeFileName} className="btn btn--dark">
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <a href="#contact" className="btn btn--outline">
                <Mail size={17} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <a
              href="#about"
              className="hero__scroll-cue hero-anim hero-anim--8"
              aria-label="Scroll to About section"
            >
              <span>Scroll to explore</span>
              <ArrowDownRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__right">
            <img
              src={personal.profileImage}
              alt={personal.profileImageAlt}
              className="hero__photo"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
