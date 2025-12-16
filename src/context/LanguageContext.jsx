import { createContext, useState, useContext, useEffect } from 'react';

const translations = {
  ru: {
    nav: {
      about: "обо мне",
      portfolio: "портфолио",
      services: "услуги",
      contacts: "контакты"
    },
    hero: {
      title: "Превращаю ваши идеи\nв работающие цифровые\nпродукты",
      subtitle: "Создаю удобные интерфейсы, разрабатываю надежные веб-приложения\nи внедряю решения на основе искусственного интеллекта"
    },
    about: {
      title: "Обо мне",
      intro: {
        title: "Объединяю дизайн и технологии",
        description: "Помогаю бизнесу расти через качественные цифровые продукты. Мой подход объединяет эстетичный дизайн с мощными технологиями, фокусируясь на пользовательском опыте и измеримых результатах."
      },
      stats: {
        years: "Лет опыта",
        projects: "Проектов завершено",
        satisfaction: "Довольных клиентов"
      },
      items: {
        philosophy: {
          label: "Философия",
          text: "Верю, что хороший дизайн решает проблемы, а технологии делают жизнь проще и удобнее"
        },
        expertise: {
          label: "Экспертиза",
          text: "Специализируюсь на создании UI/UX, разработке веб-решений и интеграции AI-технологий"
        },
        approach: {
          label: "Подход",
          text: "Начинаю с исследования задачи, работаю итеративно, поддерживаю открытую коммуникацию на всех этапах"
        }
      }
    },
    portfolio: {
      title: "Избранные проекты",
      viewAll: "Смотреть все проекты",
      viewAllLink: "https://www.behance.net/rirurkoweb",
      projects: [
        {
          title: "Nivora Cast",
          description: "Чистый дизайн интернет магазина бренда одежды с четкой иерархией и интуитивной навигацией.",
          tags: ["Веб-дизайн", "Разработка", "UI/UX"],
          image: "/nivora-cast.webp",
          link: "https://www.behance.net/gallery/240479307/Nivora-Cast-brend-odezhdy"
        },
        {
          title: "Утро в Саду",
          description: "Простая навигация по каталогу и тарифам. Интуитивный процесс оформления подписки. Адаптивная версия для всех устройств.",
          tags: ["Веб-дизайн", "Разработка", "UI/UX"],
          image: "/utrovsadu.webp",
          link: "https://www.behance.net/gallery/240479383/utro-v-sadu-bukety-po-podpiskam"
        },
        {
          title: "KayTeki",
          description: "Яркий и запоминающийся дизайн с четкой иерархией информации. Понятная навигация по услугам и тарифам.",
          tags: ["Веб-дизайн", "Разработка",  "UI/UX"],
          image: "/kayteki.webp",
          link: "https://www.behance.net/gallery/240479177/Kayteki-Design-studio"
        }
      ]
    },
    services: {
      title: "Чем я занимаюсь",
      items: [
        {
          number: "01",
          title: "Веб-дизайн",
          description: "Создаю красивые, интуитивные интерфейсы, которые нравятся пользователям. От прототипов до финального дизайна с вниманием к каждой детали.",
          link: "Обсудить проект"
        },
        {
          number: "02",
          title: "Веб-разработка",
          description: "Создаю адаптивные сайты и веб-приложения с чистым кодом. Кастомная разработка и реализация на Tilda.",
          link: "Обсудить проект"
        },
        {
          number: "03",
          title: "AI Фото и Видео",
          description: "Профессиональные фотосессии и видеопроизводство с помощью AI. Создание уникального визуального контента.",
          link: "Обсудить проект"
        },
        {
          number: "04",
          title: "Интеграция AI",
          description: "Внедрение AI-решений в ваши продукты. От генерации контента до умной автоматизации и персонализации.",
          link: "Обсудить проект"
        }
      ]
    },
    contact: {
      title: "Давайте работать вместе"
    },
    footer: {
      copyright: "© 2025 RIRUKO. Все права защищены."
    }
  },
  en: {
    nav: {
      about: "about me",
      portfolio: "portfolio",
      services: "services",
      contacts: "contacts"
    },
    hero: {
      title: "Turning your ideas\ninto working digital\nproducts",
      subtitle: "Creating user-friendly interfaces, developing reliable web applications\nand implementing artificial intelligence solutions"
    },
    about: {
      title: "About me",
      intro: {
        title: "Combining Design and Technology",
        description: "I help businesses grow through quality digital products. My approach combines aesthetic design with powerful technology, focusing on user experience and measurable results."
      },
      stats: {
        years: "Years Experience",
        projects: "Projects Completed",
        satisfaction: "Client Satisfaction"
      },
      items: {
        philosophy: {
          label: "Philosophy",
          text: "I believe good design solves problems and technology makes life simpler and more convenient"
        },
        expertise: {
          label: "Expertise",
          text: "Specializing in creating UI/UX, developing web solutions and integrating AI technologies"
        },
        approach: {
          label: "Approach",
          text: "Start with task research, work iteratively, maintain open communication throughout all project stages"
        }
      }
    },
    portfolio: {
      title: "Featured Projects",
      viewAll: "View All Projects",
      viewAllLink: "https://www.behance.net/rirurkoweb",
      projects: [
        {
          title: "Nivora Cast",
          description: "A clean design for an online clothing store with a clear hierarchy and intuitive navigation.",
          tags: ["Web Design", "Development", "UI/UX"],
          image: "/nivora-cast.webp",
          link: "https://www.behance.net/gallery/240479307/Nivora-Cast-brend-odezhdy"
        },
        {
          title: "Utro v Sadu",
          description: "Easy navigation through the catalog and tariffs. Intuitive subscription process. Responsive design for all devices.",
          tags: ["Web Design", "Development", "UI/UX"],
          image: "/utrovsadu.webp",
          link: "https://www.behance.net/gallery/240479383/utro-v-sadu-bukety-po-podpiskam"
        },
        {
          title: "KayTeki",
          description: "Bright and memorable design with clear information hierarchy. Clear navigation through services and pricing.",
          tags: ["Web Design", "Development", "UI/UX"],
          image: "/kayteki.webp",
          link: "https://www.behance.net/gallery/240479177/Kayteki-Design-studio"
        }
      ]
    },
    services: {
      title: "What I Do",
      items: [
        {
          number: "01",
          title: "Web Design",
          description: "Creating beautiful, intuitive interfaces that users love. From wireframes to final designs with attention to every detail.",
          link: "Discuss Project"
        },
        {
          number: "02",
          title: "Web Development",
          description: "Building responsive websites and web applications with clean code. Custom development and Tilda implementation.",
          link: "Discuss Project"
        },
        {
          number: "03",
          title: "AI Photo & Video",
          description: "Professional AI-powered photo shoots and video production. Creating unique visual content with artificial intelligence.",
          link: "Discuss Project"
        },
        {
          number: "04",
          title: "AI Integration",
          description: "Implementing AI solutions into your products. From content generation to smart automation and personalization.",
          link: "Discuss Project"
        }
      ]
    },
    contact: {
      title: "Let's Work Together"
    },
    footer: {
      copyright: "© 2025 RIRUKO. All rights reserved."
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('ru');

  useEffect(() => {
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang && (savedLang === 'ru' || savedLang === 'en')) {
      setLanguage(savedLang);
    }
  }, []);

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('preferredLanguage', lang);
    document.documentElement.lang = lang;
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
