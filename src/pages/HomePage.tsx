import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getFigmaIcons } from '../assets/figmaIcons';
import { ContactSection } from '../components/ContactSection';
import { useLanguage } from '../context/LanguageContext';
import { useThreeScroll } from '../context/ScrollContext';
import { useTheme } from '../context/ThemeContext';
import { FEATURED_ITEMS, PROFILE, STACK_GROUPS, UI_COPY } from '../data/portfolio';

export const HomePage: React.FC = () => {
  const { theme } = useTheme();
  const { lang } = useLanguage();
  const { scrollTo, scrollToElement, recalculateBounds } = useThreeScroll();
  const location = useLocation();
  const icons = getFigmaIcons(theme);

  useEffect(() => {
    recalculateBounds();
    const state = location.state as { targetSection?: string } | null;
    if (state?.targetSection) {
      const timer = window.setTimeout(() => {
        recalculateBounds();
        scrollToElement(state.targetSection!);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    scrollTo(0, true);
    return undefined;
  }, [location.state, recalculateBounds, scrollTo, scrollToElement]);

  return (
    <main className="page-container">
      {/* Hero Section */}
      <section className="hero-section">
        <p className="hero-eyebrow">{PROFILE.eyebrow[lang]}</p>
        <h1 className="hero-name">{PROFILE.name}</h1>
        <p className="hero-bio">{PROFILE.bio[lang]}</p>
        <button
          type="button"
          className="hero-cta"
          onClick={() => scrollToElement('contact')}
        >
          <span>{PROFILE.ctaLabel[lang]}</span>
          <img src={icons.arrow} alt="" className="hero-cta-arrow" />
        </button>
      </section>

      {/* Stacks Section */}
      <section id="stacks" className="stacks-section" data-reveal>
        <h2 className="section-label stacks-label">
          {UI_COPY.sections.stacks[lang]}
        </h2>

        <div className="stacks-list">
          {STACK_GROUPS.map((group) => (
            <article key={group.id} className="stack-item" data-reveal>
              <div className="stack-item-header">
                <h3 className="stack-item-title">{group.title[lang]}</h3>
                <span className="stack-item-category">{group.category[lang]}</span>
              </div>
              <p className="stack-item-subtitle">{group.subtitle}</p>
              <div className="stack-item-bullets">
                {group.items[lang].map((line, index) => (
                  <p key={index} className="stack-item-line">
                    - {line}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" aria-hidden="true">
        <img src={icons.divider} alt="" className="divider-svg" />
      </div>

      {/* Featured Projects & Experiences Grid */}
      <section id="projects" className="projects-section" data-reveal>
        <h2 className="section-label projects-label">
          {UI_COPY.sections.featuredProjects[lang]}
        </h2>

        <div className="projects-grid">
          {FEATURED_ITEMS.map((item) => (
            <article key={item.slug} className="project-card" data-reveal>
              <Link
                to={`/project/${item.slug}`}
                className="project-thumb-link"
                aria-label={`${UI_COPY.detail.viewDetailsAria[lang]} ${item.title}`}
              >
                <div className="project-thumb">
                  <div
                    className="project-thumb-gradient"
                    style={{ backgroundImage: item.gradient }}
                  />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="project-thumb-img"
                    loading="lazy"
                  />
                </div>
              </Link>

              <div className="project-card-body">
                <div className="project-card-header">
                  <h3 className="project-card-title">
                    <Link to={`/project/${item.slug}`}>{item.title}</Link>
                  </h3>

                  <div className="project-card-icons">
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-link"
                      aria-label={`${item.title} on GitHub`}
                      title="GitHub"
                    >
                      <img src={icons.github} alt="" width={24} height={24} />
                    </a>
                    <Link
                      to={`/project/${item.slug}`}
                      className="icon-link"
                      aria-label={`${UI_COPY.detail.viewDetailsAria[lang]} ${item.title}`}
                      title={UI_COPY.detail.viewDetailsAria[lang]}
                    >
                      <img src={icons.link} alt="" width={24} height={24} />
                    </Link>
                  </div>
                </div>

                <p className="project-card-description">
                  {item.shortDescription[lang]}
                </p>
                <p className="project-card-stack">{item.techStack}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider section-divider--footer" aria-hidden="true">
        <img src={icons.divider} alt="" className="divider-svg" />
      </div>

      {/* Contact Footer */}
      <ContactSection />
    </main>
  );
};
