import React from 'react';
import { FaTelegramPlane, FaInstagram, FaTiktok, FaBehance } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './Contact.module.scss';

const Contact = () => {
  const { t } = useLanguage();
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      id="contacts"
      className={`${styles.contactSection} ${isVisible ? styles.visible : ''}`}
      ref={ref}
    >
      <h2 className={styles.contactTitle}>{t.contact.title}</h2>

      <div className={styles.contactLinks}>
        <a href="https://t.me/rirukoweb" className={styles.contactButton} target="_blank" rel="noopener noreferrer">
          <span className={styles.contactIcon}>
            <FaTelegramPlane />
          </span>
          <span>Telegram</span>
        </a>
        <a href="https://www.instagram.com/riruko.web" className={styles.contactButton} target="_blank" rel="noopener noreferrer">
          <span className={styles.contactIcon}>
            <FaInstagram />
          </span>
          <span>Instagram</span>
        </a>
      </div>

      <div className={styles.socialLinks}>
        <a href="https://www.tiktok.com/@riruko.web?_r=1&_t=ZS-92DYY0PtifS" className={styles.socialLink} target="_blank" rel="noopener noreferrer" title="TikTok">
          <FaTiktok />
        </a>
        <a href="https://www.behance.net/rirurkoweb#" className={styles.socialLink} target="_blank" rel="noopener noreferrer" title="Behance">
          <FaBehance />
        </a>
        <a href="https://www.instagram.com/riruko.web" className={styles.socialLink} target="_blank" rel="noopener noreferrer" title="Instagram">
          <FaInstagram />
        </a>
      </div>
    </section>
  );
};

export default Contact;
