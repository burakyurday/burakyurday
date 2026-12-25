export type Locale = 'tr' | 'en';

export type NavTab = 'home' | 'work' | 'code' | 'about' | 'contact';

export interface Translations {
  a11y: {
    skipToContent: string;
    externalLink: string;
  };
  nav: {
    home: string;
    work: string;
    code: string;
    about: string;
    contact: string;
    linksSection: string;
    menu: string;
    close: string;
    languageSwitchLabel: string;
    available: string;
    search: string;
    copyEmail: string;
  };
  home: {
    roleMeta: string;
    greetings: {
      morning: string;
      afternoon: string;
      evening: string;
      night: string;
    };
    sub: string;
    searchPlaceholder: string;
    quickWorkSub: string;
    quickCodeSub: string;
    quickAgencySub: string;
    latestEyebrow: string;
    forYouTitle: string;
    forYouSub: string;
    seeAll: string;
    featuredCodeTitle: string;
    featuredCodeSub: string;
    profileTitle: string;
    profileSub: string;
    profileBio: string;
    profileCta: string;
  };
  command: {
    placeholder: string;
    empty: string;
    groupNav: string;
    groupWorks: string;
    groupCode: string;
    groupActions: string;
    actionCopyEmail: string;
    actionSwitchLang: string;
    escHint: string;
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
    featuredBadge: string;
    stackTitle: string;
    githubLink: string;
  };
  about: {
    heading: string;
    intro: string;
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
  contact: {
    heading: string;
    statement: string;
    intro: string;
    emailCardTitle: string;
    sendEmail: string;
    copy: string;
    copied: string;
    linksTitle: string;
    localTime: string;
    availability: string;
    rights: string;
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
      home: 'Ana sayfa',
      work: 'İşler',
      code: 'Yazılım',
      about: 'Hakkında',
      contact: 'İletişim',
      linksSection: 'BAĞLANTILAR',
      menu: 'Menü',
      close: 'Kapat',
      languageSwitchLabel: 'Dil seçimi',
      available: 'İzmir · Müsait',
      search: 'Ara (⌘K)',
      copyEmail: 'E-postayı kopyala',
    },
    home: {
      roleMeta: 'TASARIM · REPROGRAFİ · YAZILIM',
      greetings: {
        morning: 'Günaydın. Ben Burak.',
        afternoon: 'İyi günler. Ben Burak.',
        evening: 'İyi akşamlar. Ben Burak.',
        night: 'İyi geceler. Ben Burak.',
      },
      sub: 'Bugün neyi incelemek istersin?',
      searchPlaceholder: 'İş, proje veya araç ara',
      quickWorkSub: '8 seçili tasarım çalışması',
      quickCodeSub: '5 yazılım & açık kaynak',
      quickAgencySub: 'Ajans vitrini & CMS',
      latestEyebrow: 'Son çalışmadan',
      forYouTitle: 'Senin için',
      forYouSub: 'Öne çıkan marka, editoryal ve baskı işleri',
      seeAll: 'Tümünü gör',
      featuredCodeTitle: 'Yazılım & Araçlar',
      featuredCodeSub: 'Rust, Tauri, React ve otomasyon projeleri',
      profileTitle: 'Kısa Profil',
      profileSub: 'SAUERESSIG Group · Mutfak Ajans',
      profileBio:
        'Baskı öncesi reprografi disiplini ile web ve masaüstü yazılım mühendisliğini aynı çizgide buluşturuyorum.',
      profileCta: 'Hakkında',
    },
    command: {
      placeholder: 'Tasarım işi, yazılım projesi veya bölüm ara...',
      empty: 'Eşleşen sonuç bulunamadı.',
      groupNav: 'Sayfalar',
      groupWorks: 'Tasarım İşleri',
      groupCode: 'Yazılım Projeleri',
      groupActions: 'Hızlı İşlemler',
      actionCopyEmail: 'E-posta adresini kopyala',
      actionSwitchLang: 'Dili İngilizce yap (EN)',
      escHint: 'ESC ile kapat',
    },
    work: {
      heading: 'Seçili işler',
      intro: 'Marka kimliği, editoryal mizanpaj, ambalaj ve baskı odaklı seçki.',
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
      featuredBadge: 'Öne Çıkan Proje',
      stackTitle: 'Çekirdek Teknoloji & Araçlar',
      githubLink: 'github.com/burakyurday',
    },
    about: {
      heading: 'Hakkında',
      intro: 'İzmir merkezli grafik tasarımcı, reprograf ve kreatif geliştirici.',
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
    contact: {
      heading: 'İletişim',
      statement: 'Bir proje üzerine konuşalım.',
      intro:
        'Marka kimliği, web platformu, baskı öncesi danışmanlık veya yazılım iş birlikleri için doğrudan e-posta gönderebilirsiniz.',
      emailCardTitle: 'Doğrudan E-posta',
      sendEmail: 'Mail Gönder',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      linksTitle: 'Platformlar & Profiller',
      localTime: 'İzmir, Türkiye',
      availability: 'Yeni proje ve iş birliklerine açık',
      rights: '© 2026 M. Burak Yurday',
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
      home: 'Home',
      work: 'Work',
      code: 'Code',
      about: 'About',
      contact: 'Contact',
      linksSection: 'LINKS',
      menu: 'Menu',
      close: 'Close',
      languageSwitchLabel: 'Language switcher',
      available: 'İzmir · Available',
      search: 'Search (⌘K)',
      copyEmail: 'Copy email',
    },
    home: {
      roleMeta: 'DESIGN · PRE-PRESS · SOFTWARE',
      greetings: {
        morning: "Good morning. I'm Burak.",
        afternoon: "Good afternoon. I'm Burak.",
        evening: "Good evening. I'm Burak.",
        night: "Good night. I'm Burak.",
      },
      sub: 'What would you like to explore today?',
      searchPlaceholder: 'Search work, projects, or tools',
      quickWorkSub: '8 selected design works',
      quickCodeSub: '5 apps & open source',
      quickAgencySub: 'Agency storefront & CMS',
      latestEyebrow: 'Latest work',
      forYouTitle: 'Selected for you',
      forYouSub: 'Featured brand, editorial, and print craft',
      seeAll: 'See all',
      featuredCodeTitle: 'Software & Tools',
      featuredCodeSub: 'Rust, Tauri, React, and automation builds',
      profileTitle: 'Snapshot',
      profileSub: 'SAUERESSIG Group · Mutfak Ajans',
      profileBio:
        'Uniting industrial pre-press discipline with modern web and desktop software engineering.',
      profileCta: 'About',
    },
    command: {
      placeholder: 'Search design work, software, or pages...',
      empty: 'No matching results found.',
      groupNav: 'Pages',
      groupWorks: 'Design Works',
      groupCode: 'Software Projects',
      groupActions: 'Quick Actions',
      actionCopyEmail: 'Copy email address',
      actionSwitchLang: 'Switch language to Turkish (TR)',
      escHint: 'Press ESC to close',
    },
    work: {
      heading: 'Selected work',
      intro: 'Curated archive across brand identity, editorial print, and packaging.',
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
      featuredBadge: 'Featured Build',
      stackTitle: 'Core Stack & Tools',
      githubLink: 'github.com/burakyurday',
    },
    about: {
      heading: 'About',
      intro: 'Graphic designer, reprographer, and creative developer based in İzmir.',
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
    contact: {
      heading: 'Contact',
      statement: "Let's talk about a project.",
      intro:
        'Reach out directly for brand identity, web platforms, pre-press consulting, or creative software collaborations.',
      emailCardTitle: 'Direct Email',
      sendEmail: 'Send Email',
      copy: 'Copy',
      copied: 'Copied',
      linksTitle: 'Platforms & Profiles',
      localTime: 'İzmir, Turkey',
      availability: 'Open to select projects & collaborations',
      rights: '© 2026 M. Burak Yurday',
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
