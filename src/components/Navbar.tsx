import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavLinkItem } from '../types/portfolio';
import './Navbar.css';

interface NavbarProps {
  brandName: string;
  fullName: string;
  links: NavLinkItem[];
  activeSection: string;
}

export function Navbar({ brandName, fullName, links, activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(progress);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__glass">
        <div className="container navbar__inner">
          <a href="#home" className="navbar__brand" aria-label={`${fullName} — ${brandName} Portfolio Home`}>
            <span className="navbar__logo-mark" aria-hidden="true">
              PS
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">
                Portfolio<span className="navbar__brand-dot">.</span>
              </span>
              <span className="navbar__brand-sub">{fullName}</span>
            </span>
          </a>

          <nav className="navbar__nav" aria-label="Primary navigation">
            <ul className="navbar__list">
              {links.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="navbar__actions">
            <a href="#contact" className="navbar__cta">
              Let&apos;s Talk
            </a>
            <button
              type="button"
              className="navbar__toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {/* Subtle Scroll Progress Line */}
        <span
          className="navbar__progress"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-navigation"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="container navbar__mobile-inner">
          <ul className="navbar__mobile-list">
            {links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                    onClick={handleLinkClick}
                  >
                    <span>{item.label}</span>
                    <span className="navbar__mobile-dot" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
          <a href="#resume" className="btn btn--primary navbar__mobile-btn" onClick={handleLinkClick}>
            Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}
