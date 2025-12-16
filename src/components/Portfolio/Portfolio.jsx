import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './Portfolio.module.scss';

const Portfolio = () => {
  const { t } = useLanguage();
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      id="portfolio"
      className={`${styles.portfolioSection} ${isVisible ? styles.visible : ''}`}
      ref={ref}
    >
      <h2 className={styles.sectionTitle}>{t.portfolio.title}</h2>

      <div className={styles.portfolioGrid}>
        {t.portfolio.projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.projectCard}
          >
            <div className={styles.projectImage}>
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />
              <div className={styles.projectOverlay}>
                <span className={styles.viewProject}>→</span>
              </div>
            </div>
            <div className={styles.projectInfo}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDescription}>{project.description}</p>
              <div className={styles.projectTags}>
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>

      <a
        href={t.portfolio.viewAllLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.ctaButton}
      >
        {t.portfolio.viewAll}
      </a>
    </section>
  );
};

export default Portfolio;
