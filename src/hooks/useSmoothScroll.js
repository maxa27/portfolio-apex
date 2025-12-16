import { useEffect } from 'react';

const useSmoothScroll = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'auto';

    let currentScroll = window.scrollY || window.pageYOffset;
    let targetScroll = currentScroll;
    let isAnimating = false;
    let rafId = null;

    // Параметры для настройки плавности
    const LERP_FACTOR = 0.12; // Увеличено для более отзывчивого, но плавного движения
    const MIN_DIFF = 0.1; // Порог остановки

    const smoothStep = () => {
      const diff = targetScroll - currentScroll;

      if (Math.abs(diff) > MIN_DIFF) {
        // Простое линейное приближение без инерции
        currentScroll += diff * LERP_FACTOR;
        window.scrollTo({
          top: currentScroll,
          behavior: 'auto'
        });
        isAnimating = true;
        rafId = requestAnimationFrame(smoothStep);
      } else {
        currentScroll = targetScroll;
        window.scrollTo({
          top: currentScroll,
          behavior: 'auto'
        });
        isAnimating = false;
        rafId = null;
      }
    };

    const handleWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();

      let delta = e.deltaY;

      if (e.deltaMode === 1) {
        delta *= 16;
      }

      // Можно попробовать разные значения: 0.3-0.7
      targetScroll += delta * 0.4;
      targetScroll = Math.max(0, Math.min(targetScroll, document.documentElement.scrollHeight - window.innerHeight));

      if (!isAnimating) {
        smoothStep();
      }
    };

    const handleClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const targetId = anchor.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          targetScroll = targetElement.getBoundingClientRect().top + (window.scrollY || window.pageYOffset);
          currentScroll = window.scrollY || window.pageYOffset;
          if (!isAnimating) {
            smoothStep();
          }
        }
      }
    };

    const handleScroll = () => {
      if (!isAnimating) {
        currentScroll = window.scrollY || window.pageYOffset;
        targetScroll = currentScroll;
      }
    };

    document.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    document.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      document.removeEventListener('wheel', handleWheel, { capture: true });
      document.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);
};

export default useSmoothScroll;