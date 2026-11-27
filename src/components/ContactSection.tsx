import React from 'react';
import { getFigmaIcons } from '../assets/figmaIcons';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { PROFILE, UI_COPY } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const { theme } = useTheme();
  const { lang } = useLanguage();
  const icons = getFigmaIcons(theme);

  return (
    <footer id="contact" className="contact-section" data-reveal>
      <h2 className="section-label contact-label">
        {UI_COPY.sections.contact[lang]}
      </h2>

      <div className="contact-buttons">
        <a className="contact-btn" href={`mailto:${PROFILE.email}`}>
          <img src={icons.mail} alt="" width={24} height={24} />
          <span>{UI_COPY.contactButtons.email[lang]}</span>
        </a>

        <a
          className="contact-btn"
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={icons.linkedin} alt="" width={24} height={24} />
          <span>{UI_COPY.contactButtons.linkedin[lang]}</span>
        </a>

        <a
          className="contact-btn"
          href={PROFILE.resumeUrl[lang]}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={icons.resume} alt="" width={24} height={24} />
          <span>{UI_COPY.contactButtons.resume[lang]}</span>
        </a>

        <a
          className="contact-btn"
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={icons.githubBtn} alt="" width={24} height={24} />
          <span>{UI_COPY.contactButtons.github[lang]}</span>
        </a>
      </div>
    </footer>
  );
};
