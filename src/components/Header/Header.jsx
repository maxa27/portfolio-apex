import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Header.module.scss';

const Header = () => {
  const { language, changeLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        {/* <div className={styles.logoIcon}>
          <svg width="30" height="34" viewBox="0 0 30 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M29.0781 9.61816V24.3818L14.5391 34L0 24.3818V9.61816L14.5391 0L29.0781 9.61816ZM2.90723 23.5986L14.5391 31.3154L26.1709 23.5986L14.5391 17.6709L2.90723 23.5986ZM2.23633 22.3682L12.9736 17L2.23633 11.6318V22.3682ZM16.1045 17L26.8418 22.3682V11.6318L16.1045 17ZM2.90723 10.4014L14.5391 16.3291L26.1709 10.4014L14.5391 2.68457L2.90723 10.4014Z" fill="white"/>
          </svg>
        </div> */}
        <span>riruko</span>
      </div>

      <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`${styles.headerRight} ${menuOpen ? styles.open : ''}`}>
        <nav className={styles.nav}>
          <a href="#about" onClick={handleLinkClick}>{t.nav.about}</a>
          <a href="#portfolio" onClick={handleLinkClick}>{t.nav.portfolio}</a>
          <a href="#services" onClick={handleLinkClick}>{t.nav.services}</a>
          <a href="#contacts" onClick={handleLinkClick}>{t.nav.contacts}</a>
        </nav>

        <div className={styles.langSwitcher}>
          <button
            className={`${styles.langBtn} ${language === 'ru' ? styles.active : ''}`}
            onClick={() => changeLanguage('ru')}
          >
            Русский
          </button>
          <span className={styles.separator}>/</span>
          <button
            className={`${styles.langBtn} ${language === 'en' ? styles.active : ''}`}
            onClick={() => changeLanguage('en')}
          >
            English
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
