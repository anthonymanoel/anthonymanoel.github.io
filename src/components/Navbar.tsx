import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getFigmaIcons } from '../assets/figmaIcons';
import { useLanguage } from '../context/LanguageContext';
import { useThreeScroll } from '../context/ScrollContext';
import { useTheme } from '../context/ThemeContext';
import { PROFILE, UI_COPY } from '../data/portfolio';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const { scrollTo, scrollToElement, recalculateBounds } = useThreeScroll();
  const location = useLocation();
  const navigate = useNavigate();
  const icons = getFigmaIcons(theme);

  const handleSectionLink = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { targetSection: sectionId } });
      return;
    }
    scrollToElement(sectionId);
  };

  const handleLogoClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
      return;
    }
    scrollTo(0);
  };

  const handleLangChange = (nextLang: 'en' | 'pt') => {
    if (nextLang === lang) return;
    setLang(nextLang);
    window.requestAnimationFrame(() => recalculateBounds());
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="navbar-logo"
          onClick={handleLogoClick}
          aria-label="Anthony Manoel Home"
        >
          {PROFILE.logo}
        </button>

        <nav className="navbar-links" aria-label="Main navigation">
          <button
            type="button"
            className="navbar-link"
            onClick={() => handleSectionLink('projects')}
          >
            {UI_COPY.nav.projects[lang]}
          </button>

          <a
            className="navbar-link"
            href={PROFILE.resumeUrl[lang]}
            target="_blank"
            rel="noopener noreferrer"
          >
            {UI_COPY.nav.resume[lang]}
          </a>

          <button
            type="button"
            className="navbar-link"
            onClick={() => handleSectionLink('contact')}
          >
            {UI_COPY.nav.contact[lang]}
          </button>

          <div className="lang-toggle" role="group" aria-label="Language selector">
            <button
              type="button"
              className={`lang-option ${lang === 'en' ? 'lang-option--active' : ''}`}
              onClick={() => handleLangChange('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <span className="lang-sep" aria-hidden="true">|</span>
            <button
              type="button"
              className={`lang-option ${lang === 'pt' ? 'lang-option--active' : ''}`}
              onClick={() => handleLangChange('pt')}
              aria-pressed={lang === 'pt'}
            >
              PT
            </button>
          </div>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? UI_COPY.nav.switchToLight[lang]
                : UI_COPY.nav.switchToDark[lang]
            }
            title={
              theme === 'dark'
                ? UI_COPY.nav.switchToLight[lang]
                : UI_COPY.nav.switchToDark[lang]
            }
          >
            <img src={icons.themeToggle} alt="" width={24} height={24} />
          </button>
        </nav>
      </div>
    </header>
  );
};
