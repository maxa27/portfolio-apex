import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Orb from '../Orb/Orb';
import styles from './Hero.module.scss';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <div className={styles.orbBackground}>
        <Orb
          hoverIntensity={0.5}
          rotateOnHover={true}
          hue={0}
          forceHoverState={false}
        />
      </div>

      <div className={styles.verticalLine}></div>
      <div className={styles.horizontalLine}></div>

      <div className={`${styles.sideText} ${styles.sideTextLeftTop}`}>
        Attention to detail at every<br />
        development stage
      </div>

      <div className={`${styles.sideText} ${styles.sideTextLeftBottom}`}>
        Stable performance and long term<br />
        perspective
      </div>

      <div className={`${styles.sideText} ${styles.sideTextRightTop}`}>
        Transparent workflow from start<br />
        to finish
      </div>

      <div className={`${styles.sideText} ${styles.sideTextRightBottom}`}>
        Have an idea or project?<br />
        Write to me and we'll discuss all the details.
      </div>

      <div className={styles.heroContent}>
        <h1 className={styles.mainTitle}>
          {t.hero.title.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < t.hero.title.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))}
        </h1>
        <p className={styles.subtitle}>
          {t.hero.subtitle.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < t.hero.subtitle.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Hero;
