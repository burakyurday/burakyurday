export type Locale = 'tr' | 'en';

export interface Translations {
  a11y: {
    skipToContent: string;
    externalLink: string;
  };
  nav: {
    work: string;
    code: string;
    about: string;
    contact: string;
    menu: string;
    close: string;
    languageSwitchLabel: string;
  };
  hero: {
    line1: string;
    line2: string;
    bio: string;
    jumpWork: string;
    jumpCode: string;
    roleMeta: string;
    locationLabel: string;
  };
  work: {
    heading: string;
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
  };
  about: {
    heading: string;
    portraitAlt: string;
    editorialBio: string;
    practiceTitle: string;
    experienceTitle: string;
    toolsTitle: string;
    certsTitle: string;
    langsTitle: string;
    agencyNote: string;
    agencyLinkLabel: string;
  };
  footer: {
    statement: string;
    copy: string;
    copied: string;
    emailLabel: string;
    localTime: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  tr: {
    a11y: {
      skipToContent: 'İçeriğe geç',
      externalLink: 'Yeni sekmede açılır',
    },
    nav: {
      work: 'İşler',
      code: 'Yazılım',
      about: 'Hakkında',
      contact: 'İletişim',
      menu: 'Menü',
      close: 'Kapat',
      languageSwitchLabel: 'Dil seçimi',
    },
    hero: {
      line1: 'Tasarım niyeti,',
      line2: 'yazılım hassasiyeti',
      bio: 'Grafik tasarım, baskı öncesi reprografi ve yazılım geliştirme kesişiminde çalışan kreatif geliştirici. SAUERESSIG bünyesinde reprografi pratiğini sürdürürken Mutfak Ajans çatısı altında web platformları ve masaüstü araçlar üretiyor.',
      jumpWork: 'Seçili çalışmalar',
      jumpCode: 'Yazılım ve araçlar',
      roleMeta: 'Tasarım · Baskı Öncesi · Yazılım',
      locationLabel: 'İzmir, Türkiye',
    },
    work: {
      heading: 'Seçili işler',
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
      heading: 'Yazılım',
      intro:
        'Yaratıcı ekipler, yayın akışları ve günlük üretim süreçleri için geliştirilen masaüstü uygulamaları, web platformları ve otomasyonlar.',
      githubLink: 'github.com/burakyurday',
    },
    about: {
      heading: 'Hakkında',
      portraitAlt: 'M. Burak Yurday portresi',
      editorialBio:
        'Baskı öncesi reprografi disiplini ile yazılım mühendisliğini aynı çizgide buluşturuyorum. Bir ambalaj bıçak izindeki milimetrik hassasiyet ile bir arayüzün ya da Rust tabanlı masaüstü aracının mimarisi benim için aynı özenin devamı.',
      practiceTitle: 'Stüdyo',
      experienceTitle: 'Deneyim ve Eğitim',
      toolsTitle: 'Araçlar',
      certsTitle: 'Sertifikalar',
      langsTitle: 'Diller',
      agencyNote:
        'Mutfak Ajans çatısı altında marka kimliği, özel içerik sistemleri ve yaratıcı ekipler için dijital araçlar geliştiriyorum.',
      agencyLinkLabel: 'mutfakajans.com.tr',
    },
    footer: {
      statement: 'Bir proje üzerine konuşalım.',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      emailLabel: 'E-posta',
      localTime: 'İzmir',
      rights: '© 2026 M. Burak Yurday',
    },
  },
  en: {
    a11y: {
      skipToContent: 'Skip to content',
      externalLink: 'Opens in a new tab',
    },
    nav: {
      work: 'Work',
      code: 'Code',
      about: 'About',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
      languageSwitchLabel: 'Language switcher',
    },
    hero: {
      line1: 'Design with intent,',
      line2: 'build with purpose',
      bio: 'Creative developer working across graphic design, pre-press reprography, and software engineering. Practicing industrial pre-press at SAUERESSIG while building web platforms and desktop tools through Mutfak Ajans.',
      jumpWork: 'Selected works',
      jumpCode: 'Software & tools',
      roleMeta: 'Design · Pre-Press · Software',
      locationLabel: 'İzmir, Turkey',
    },
    work: {
      heading: 'Selected work',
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
      heading: 'Code',
      intro:
        'Desktop applications, web platforms, and quiet automation pipelines built for creative teams and practical production workflows.',
      githubLink: 'github.com/burakyurday',
    },
    about: {
      heading: 'About',
      portraitAlt: 'Portrait of M. Burak Yurday',
      editorialBio:
        'I work where pre-press reprography and software engineering meet. The millimetre discipline required on a packaging plate carries straight into how I structure web interfaces and build desktop tools in Rust and TypeScript.',
      practiceTitle: 'Practice',
      experienceTitle: 'Experience & Education',
      toolsTitle: 'Tools',
      certsTitle: 'Certifications',
      langsTitle: 'Languages',
      agencyNote:
        'Through Mutfak Ajans, I design brand identities, custom web platforms, and practical software for creative teams.',
      agencyLinkLabel: 'mutfakajans.com.tr',
    },
    footer: {
      statement: "Let's talk about a project.",
      copy: 'Copy',
      copied: 'Copied',
      emailLabel: 'Email',
      localTime: 'İzmir',
      rights: '© 2026 M. Burak Yurday',
    },
  },
};
