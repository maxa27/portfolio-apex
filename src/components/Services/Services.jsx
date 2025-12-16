import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './Services.module.scss';

const Services = () => {
  const { t } = useLanguage();
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      id="services"
      className={`${styles.servicesSection} ${isVisible ? styles.visible : ''}`}
      ref={ref}
    >
      <h2 className={styles.sectionTitle}>{t.services.title}</h2>

      <div className={styles.servicesGrid}>
        {t.services.items.map((service, index) => (
          <div key={index} className={styles.serviceCard}>
            <div className={styles.serviceNumber}>{service.number}</div>
            <h3 className={styles.serviceTitle}>{service.title}</h3>
            <p className={styles.serviceDescription}>{service.description}</p>
            <a href="#contacts" className={styles.serviceLink}>
              {service.link}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
