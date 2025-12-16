import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Footer.module.scss';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <p>{t.footer.copyright}</p>
    </footer>
  );
};

export default Footer;
