export type Locale = 'tr' | 'en';

export interface Translations {
  a11y: {
    skipToContent: string;
    toggleTheme: string;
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
    topScript: string;
    displayWord: string;
    connector: string;
    signature: string;
    playLabel: string;
    pauseLabel: string;
  };
  identity: {
    eyebrow: string;
    heading: string;
    statement: string;
    disciplines: Array<{ title: string; detail: string }>;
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
  };
  about: {
    heading: string;
    certsTitle: string;
    langsTitle: string;
    agencyLinkLabel: string;
  };
  contact: {
    heading: string;
    copy: string;
    copied: string;
    sendEmail: string;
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
      work: 'İşler',
      code: 'Yazılım',
      about: 'Hakkında',
      contact: 'İletişim',
      menu: 'Menü',
      close: 'Kapat',
      languageSwitchLabel: 'Dil seçimi',
    },
    hero: {
      topScript: 'Tasarım ve Kod',
      displayWord: 'Portfolio',
      connector: 'by',
      signature: 'Burak Yurday',
      playLabel: 'Animasyonu oynat',
      pauseLabel: 'Animasyonu duraklat',
    },
    identity: {
      eyebrow: 'İzmir, Arthings Animation Studio & Mutfak Ajans',
      heading: 'Baskı öncesi hassasiyet, modern web mühendisliği.',
      statement:
        'Ambalaj reprografisindeki renk ayrımı ve milimetrik baskı disiplinini, animasyon prodüksiyonu, React arayüzleri ve Rust tabanlı masaüstü araçlara taşıyorum.',
      disciplines: [
        { title: 'Marka & Logo', detail: 'Vektör kimlik sistemleri ve kurumsal amblemler' },
        { title: 'Editoryal & Baskı', detail: 'Kitap kapağı, dergi mizanpajı ve baskı hazırlığı' },
        { title: 'Reprografi', detail: 'Endüstriyel ambalaj için renk ayrımı ve kalite kontrol' },
        { title: 'Web & Yazılım', detail: 'TypeScript web uygulamaları ve Rust / Tauri araçlar' },
      ],
    },
    work: {
      heading: 'Seçili işler',
      intro: 'Marka kimliği, editoryal mizanpaj ve ambalaj çalışmalarından bir seçki.',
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
      openBehance: "Behance'de aç",
      tools: 'Araçlar',
      year: 'Yıl',
      discipline: 'Disiplin',
    },
    code: {
      heading: 'Yazılım & Araçlar',
      intro: 'Yaratıcı ekipler için geliştirilen masaüstü uygulamaları, web platformları ve otomasyonlar.',
      githubLink: 'GitHub profili',
      stackTitle: 'Teknolojiler',
    },
    about: {
      heading: 'Deneyim & Eğitim',
      certsTitle: 'Sertifikalar',
      langsTitle: 'Diller',
      agencyLinkLabel: 'mutfakajans.com.tr',
    },
    contact: {
      heading: 'Bir proje üzerine konuşalım.',
      copy: 'E-postayı kopyala',
      copied: 'Kopyalandı',
      sendEmail: 'E-posta gönder',
      rights: '© 2027 M. Burak Yurday',
    },
  },
  en: {
    a11y: {
      skipToContent: 'Skip to content',
      toggleTheme: 'Toggle theme',
    },
    nav: {
      work: 'Work',
      code: 'Software',
      about: 'About',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
      languageSwitchLabel: 'Language switcher',
    },
    hero: {
      topScript: 'A Design & Code',
      displayWord: 'Portfolio',
      connector: 'of',
      signature: 'Burak Yurday',
      playLabel: 'Play animation',
      pauseLabel: 'Pause animation',
    },
    identity: {
      eyebrow: 'İzmir, Arthings Animation Studio & Mutfak Ajans',
      heading: 'Pre-press precision meets web engineering.',
      statement:
        'Bringing industrial color separation and print discipline into animation production, fast React interfaces, and Rust-powered desktop tools.',
      disciplines: [
        { title: 'Brand & Logo', detail: 'Vector identity systems and institutional emblems' },
        { title: 'Editorial & Print', detail: 'Book covers, multi-page magazines, and press prep' },
        { title: 'Reprography', detail: 'Color separation and QC for industrial packaging' },
        { title: 'Web & Software', detail: 'TypeScript web apps and Rust / Tauri utilities' },
      ],
    },
    work: {
      heading: 'Selected work',
      intro: 'A selection of brand identity, editorial print, and packaging work.',
      viewGrid: 'Grid',
      viewIndex: 'List',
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
      intro: 'Desktop applications, web platforms, and automation built for creative production.',
      githubLink: 'GitHub profile',
      stackTitle: 'Stack',
    },
    about: {
      heading: 'Experience & Education',
      certsTitle: 'Certifications',
      langsTitle: 'Languages',
      agencyLinkLabel: 'mutfakajans.com.tr',
    },
    contact: {
      heading: 'Let us talk about a project.',
      copy: 'Copy email',
      copied: 'Copied',
      sendEmail: 'Send email',
      rights: '© 2027 M. Burak Yurday',
    },
  },
};
