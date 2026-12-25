export type Locale = 'tr' | 'en';

export interface Translations {
  a11y: {
    skipToContent: string;
    toggleTheme: string;
  };
  nav: {
    subtitle: string;
    work: string;
    code: string;
    about: string;
    contact: string;
    index: string;
    menu: string;
    close: string;
    languageSwitchLabel: string;
  };
  orbit: {
    hintDesktop: string;
    hintMobile: string;
    openCase: string;
    exploreIndex: string;
  };
  identity: {
    bgTop: string;
    bgBottom: string;
    eyebrow: string;
    statement: string;
    ctaPrimary: string;
    ctaSecondary: string;
    disciplines: [string, string, string, string];
  };
  work: {
    heading: string;
    intro: string;
    viewGrid: string;
    viewIndex: string;
    filters: {
      all: string;
      brand: string;
      editorial: string;
      packaging: string;
    };
    prev: string;
    next: string;
    close: string;
    openBehance: string;
    tools: string;
    year: string;
    discipline: string;
  };
  code: {
    heading: string;
    intro: string;
    githubLink: string;
    stackTitle: string;
    folderHint: string;
  };
  about: {
    heading: string;
    experienceTitle: string;
    certsTitle: string;
    langsTitle: string;
    agencyNote: string;
    agencyLinkLabel: string;
  };
  contact: {
    availability: string;
    statement: string;
    copy: string;
    copied: string;
    sendEmail: string;
    localTime: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  tr: {
    a11y: {
      skipToContent: 'İçeriğe geç',
      toggleTheme: 'Temayı değiştir',
    },
    nav: {
      subtitle: 'Tasarım · Reprografi · Yazılım',
      work: 'İşler',
      code: 'Yazılım',
      about: 'Hakkında',
      contact: 'İletişim',
      index: 'İndeks',
      menu: 'Menü',
      close: 'Kapat',
      languageSwitchLabel: 'Dil seçimi',
    },
    orbit: {
      hintDesktop: 'Sürükle veya kartların üzerine gel · Açmak için tıkla',
      hintMobile: 'Kaydır · Açmak için bir işe dokun',
      openCase: 'İşi incele',
      exploreIndex: 'Tüm işler',
    },
    identity: {
      bgTop: 'Creative',
      bgBottom: 'Developer',
      eyebrow: 'İZMİR · SAUERESSIG & MUTFAK AJANS',
      statement:
        'Baskı öncesi reprografideki milimetrik hassasiyeti, modern web arayüzleri ve Rust tabanlı masaüstü araçlarla birleştiriyorum.',
      ctaPrimary: 'İletişime geç',
      ctaSecondary: 'Yazılımları gör',
      disciplines: [
        'Marka & Logo',
        'Editoryal & Baskı',
        'Reprografi',
        'Web & Yazılım',
      ],
    },
    work: {
      heading: 'Seçili işler',
      intro: 'Marka kimliği, editoryal mizanpaj, ambalaj ve baskı arşivi.',
      viewGrid: 'Izgara',
      viewIndex: 'Liste',
      filters: {
        all: 'Tümü',
        brand: 'Marka & Logo',
        editorial: 'Editoryal & Baskı',
        packaging: 'Ambalaj & Afiş',
      },
      prev: 'Önceki',
      next: 'Sonraki',
      close: 'Kapat',
      openBehance: "Behance'de incele",
      tools: 'Araçlar',
      year: 'Yıl',
      discipline: 'Disiplin',
    },
    code: {
      heading: 'Yazılım & Araçlar',
      intro:
        'Yaratıcı ekipler ve günlük üretim akışları için geliştirilen masaüstü uygulamaları, web platformları ve otomasyonlar.',
      githubLink: 'github.com/burakyurday',
      stackTitle: 'Çekirdek Araçlar',
      folderHint: 'Aç',
    },
    about: {
      heading: 'Deneyim & Eğitim',
      experienceTitle: 'Yolculuk',
      certsTitle: 'Sertifikalar',
      langsTitle: 'Diller',
      agencyNote:
        'Mutfak Ajans çatısı altında marka kimliği, özel içerik sistemleri ve dijital araçlar geliştiriyorum.',
      agencyLinkLabel: 'mutfakajans.com.tr',
    },
    contact: {
      availability: 'Yeni proje ve iş birliklerine açık',
      statement: 'Bir proje üzerine konuşalım.',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      sendEmail: 'E-posta gönder',
      localTime: 'İzmir',
      rights: '© 2026 M. Burak Yurday',
    },
  },
  en: {
    a11y: {
      skipToContent: 'Skip to content',
      toggleTheme: 'Toggle theme',
    },
    nav: {
      subtitle: 'Design · Pre-Press · Software',
      work: 'Work',
      code: 'Code',
      about: 'About',
      contact: 'Contact',
      index: 'Index',
      menu: 'Menu',
      close: 'Close',
      languageSwitchLabel: 'Language switcher',
    },
    orbit: {
      hintDesktop: 'Drag or hover a card to pause · Click to open',
      hintMobile: 'Swipe · Tap any work to open',
      openCase: 'Open case',
      exploreIndex: 'All work',
    },
    identity: {
      bgTop: 'Creative',
      bgBottom: 'Developer',
      eyebrow: 'İZMİR · SAUERESSIG & MUTFAK AJANS',
      statement:
        'Pairing industrial pre-press precision with modern web interfaces and Rust-powered desktop tools.',
      ctaPrimary: 'Get in touch',
      ctaSecondary: 'Explore software',
      disciplines: [
        'Brand & Logo',
        'Editorial & Print',
        'Reprography',
        'Web & Software',
      ],
    },
    work: {
      heading: 'Selected work',
      intro: 'Archive across brand identity, editorial print, and packaging.',
      viewGrid: 'Grid',
      viewIndex: 'Index',
      filters: {
        all: 'All',
        brand: 'Brand & Logo',
        editorial: 'Editorial & Print',
        packaging: 'Packaging & Poster',
      },
      prev: 'Previous',
      next: 'Next',
      close: 'Close',
      openBehance: 'View on Behance',
      tools: 'Tools',
      year: 'Year',
      discipline: 'Discipline',
    },
    code: {
      heading: 'Software & Tools',
      intro:
        'Desktop applications, web platforms, and quiet automation built for creative teams and practical workflows.',
      githubLink: 'github.com/burakyurday',
      stackTitle: 'Core Stack',
      folderHint: 'Open',
    },
    about: {
      heading: 'Experience & Education',
      experienceTitle: 'Timeline',
      certsTitle: 'Certifications',
      langsTitle: 'Languages',
      agencyNote:
        'Through Mutfak Ajans, I design brand identities, custom web platforms, and tools for creative teams.',
      agencyLinkLabel: 'mutfakajans.com.tr',
    },
    contact: {
      availability: 'Open to select projects & collaborations',
      statement: "Let's talk about a project.",
      copy: 'Copy',
      copied: 'Copied',
      sendEmail: 'Send email',
      localTime: 'İzmir',
      rights: '© 2026 M. Burak Yurday',
    },
  },
};
