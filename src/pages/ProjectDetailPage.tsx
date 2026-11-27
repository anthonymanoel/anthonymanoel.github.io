import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getFigmaIcons } from '../assets/figmaIcons';
import { ContactSection } from '../components/ContactSection';
import { useLanguage } from '../context/LanguageContext';
import { useThreeScroll } from '../context/ScrollContext';
import { useTheme } from '../context/ThemeContext';
import { FEATURED_ITEMS, UI_COPY } from '../data/portfolio';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { theme } = useTheme();
  const { lang } = useLanguage();
  const { scrollTo, recalculateBounds } = useThreeScroll();
  const icons = getFigmaIcons(theme);

  const currentIndex = FEATURED_ITEMS.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? FEATURED_ITEMS[currentIndex] : null;
  const nextProject =
    currentIndex >= 0
      ? FEATURED_ITEMS[(currentIndex + 1) % FEATURED_ITEMS.length]
      : null;

  useEffect(() => {
    scrollTo(0, true);
    const timer = window.setTimeout(() => {
      recalculateBounds();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [slug, scrollTo, recalculateBounds]);

  if (!project) {
    return (
      <main className="page-container detail-page">
        <div className="detail-not-found">
          <p className="hero-eyebrow">404</p>
          <h1 className="detail-title">{UI_COPY.detail.notFound[lang]}</h1>
          <Link to="/" className="detail-back-link">
            {'\u2190'} {UI_COPY.detail.back[lang]}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container detail-page">
      <div className="detail-top-bar">
        <Link to="/" className="detail-back-link">
          {'\u2190'} {UI_COPY.detail.back[lang]}
        </Link>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="detail-github-link"
        >
          <img src={icons.github} alt="" width={24} height={24} />
          <span>{UI_COPY.detail.viewGithub[lang]}</span>
        </a>
      </div>

      <section className="detail-hero">
        <p className="detail-meta">
          {project.kind[lang]} {'\u00b7'} {project.period[lang]} {'\u00b7'} {project.location[lang]}
        </p>
        <h1 className="detail-title">{project.title}</h1>
        <p className="detail-role">{project.role[lang]}</p>
        <p className="detail-overview-lead">{project.overview[lang]}</p>
      </section>

      <div className="detail-banner">
        <div
          className="project-thumb-gradient"
          style={{ backgroundImage: project.gradient }}
        />
        <img src={project.image} alt={project.title} className="project-thumb-img" />
      </div>

      <section className="detail-section" data-reveal>
        <h2 className="section-label detail-section-label">
          {UI_COPY.detail.keyWork[lang]}
        </h2>
        <div className="detail-section-content">
          {project.highlights[lang].map((bullet, idx) => (
            <p key={idx} className="detail-bullet">
              - {bullet}
            </p>
          ))}
        </div>
      </section>

      <section className="detail-section" data-reveal>
        <h2 className="section-label detail-section-label">
          {UI_COPY.detail.architecture[lang]}
        </h2>
        <div className="detail-section-content">
          {project.architectureNotes[lang].map((note, idx) => (
            <p key={idx} className="detail-bullet">
              - {note}
            </p>
          ))}
          {project.statusNote && (
            <p className="detail-status-note">{project.statusNote[lang]}</p>
          )}
        </div>
      </section>

      <section className="detail-section" data-reveal>
        <h2 className="section-label detail-section-label">
          {UI_COPY.detail.stack[lang]}
        </h2>
        <div className="detail-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="detail-tag">
              {tag}
            </span>
          ))}
        </div>
      </section>

      {nextProject && (
        <div className="detail-next-row" data-reveal>
          <span className="section-label">{UI_COPY.detail.nextProject[lang]}</span>
          <Link to={`/project/${nextProject.slug}`} className="detail-next-link">
            <span>{nextProject.title}</span>
            <img src={icons.arrow} alt="" className="hero-cta-arrow" />
          </Link>
        </div>
      )}

      <div className="section-divider section-divider--footer" aria-hidden="true">
        <img src={icons.divider} alt="" className="divider-svg" />
      </div>

      <ContactSection />
    </main>
  );
};
