import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './About.module.scss';

const About = () => {
  const { t } = useLanguage();
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      id="about"
      className={`${styles.aboutSection} ${isVisible ? styles.visible : ''}`}
      ref={ref}
    >
      <h2 className={styles.sectionTitle}>{t.about.title}</h2>

      <div className={styles.aboutIntro}>
        <div className={styles.aboutIntroContent}>
          <div className={styles.aboutIntroText}>
            <h3 className={styles.introTitle}>{t.about.intro.title}</h3>
            <p className={styles.introDescription}>
              {t.about.intro.description}
            </p>
          </div>
          <div className={styles.aboutStats}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>2+</div>
              <div className={styles.statLabel}>{t.about.stats.years}</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>27+</div>
              <div className={styles.statLabel}>{t.about.stats.projects}</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>100%</div>
              <div className={styles.statLabel}>{t.about.stats.satisfaction}</div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.aboutGrid}>
        {Object.values(t.about.items).map((item, index) => (
          <div key={index} className={styles.aboutItem}>
            <div className={styles.aboutNumber}>0{index + 1}</div>
            <div className={styles.aboutLabel}>{item.label}</div>
            <div className={styles.aboutText}>
              {item.text.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < item.text.split('\n').length - 1 && <br />}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
