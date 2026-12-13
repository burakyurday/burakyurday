export type Locale = 'tr' | 'en';

export interface ArchitectureStepCopy {
  code: string;
  label: string;
  detail: string;
}

export interface Translations {
  a11y: {
    skipToContent: string;
    externalLink: string;
  };
  nav: {
    design: string;
    engineering: string;
    craft: string;
    experience: string;
    contact: string;
    locationShort: string;
    openMenu: string;
    closeMenu: string;
    languageSwitchLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    avatarAlt: string;
    chips: [string, string, string, string];
    proofItems: [string, string, string, string];
  };
  design: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    viewProfile: string;
    filters: {
      all: string;
      brand: string;
      editorial: string;
      packaging: string;
    };
    openWork: string;
    modal: {
      close: string;
      yearLabel: string;
      categoryLabel: string;
      toolsLabel: string;
      viewOnBehance: string;
    };
  };
  engineering: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    viewGithub: string;
    featuredLabel: string;
    architectureTitle: string;
    architectureSteps: [
      ArchitectureStepCopy,
      ArchitectureStepCopy,
      ArchitectureStepCopy,
    ];
  };
  craft: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    stackLabel: string;
    studioBadge: string;
    blueprintLabel: string;
  };
  hairline: {
    eyebrow: string;
    title: string;
    description: string;
    hint: string;
    playTour: string;
    iframeTitle: string;
  };
  experience: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    viewLinkedin: string;
    types: {
      experience: string;
      education: string;
      volunteer: string;
    };
    certificationsTitle: string;
    certificationsSubtitle: string;
    languagesTitle: string;
  };
  footer: {
    eyebrow: string;
    statement: string;
    subtext: string;
    sendEmail: string;
    copyEmail: string;
    copied: string;
    copyFailed: string;
    localTimeLabel: string;
    linksLabel: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  tr: {
    a11y: {
      skipToContent: 'İçeriğe geç',
      externalLink: 'Yeni sekmede açılır',
    },
    nav: {
      design: 'Tasarım',
      engineering: 'Yazılım',
      craft: 'Disiplinler',
      experience: 'Deneyim',
      contact: 'İletişim',
      locationShort: 'İzmir, TR',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
      languageSwitchLabel: 'Dil seçimi',
    },
    hero: {
      eyebrow: 'M. Burak Yurday · İzmir, TR',
      title: 'Tasarım niyeti, yazılım hassasiyeti',
      description:
        'Grafik tasarım, arayüz mühendisliği ve masaüstü araç geliştirme kesişiminde çalışan kreatif geliştirici. SAUERESSIG bünyesinde reprografi pratiğini sürdürürken Mutfak Ajans çatısı altında dijital ürünler üretiyor.',
      primaryCta: 'Çalışmaları İncele',
      secondaryCta: 'İletişime Geç',
      avatarAlt: 'M. Burak Yurday portresi',
      chips: ['Figma', 'Next.js', 'Rust / Tauri', 'Baskı Öncesi'],
      proofItems: [
        '8 Behance Projesi',
        'Mutfak Ajans Kurucusu',
        'SAUERESSIG Reprographer',
        'Rust · Next.js · Figma',
      ],
    },
    design: {
      index: '01',
      eyebrow: 'Seçili Tasarımlar',
      title: 'Marka, editoryal ve baskı arşivi',
      subtitle:
        'Kurumsal kimlik, kitap kapağı, dergi mizanpajı ve ambalaj odağında üretilmiş seçili Behance çalışmaları.',
      viewProfile: 'Behance Profili',
      filters: {
        all: 'Tümü',
        brand: 'Marka & Logo',
        editorial: 'Editoryal & Baskı',
        packaging: 'Ambalaj & Afiş',
      },
      openWork: 'Çalışmayı incele',
      modal: {
        close: 'Pencereyi kapat',
        yearLabel: 'Yıl',
        categoryLabel: 'Kategori',
        toolsLabel: 'Araçlar',
        viewOnBehance: "Behance'de Görüntüle",
      },
    },
    engineering: {
      index: '02',
      eyebrow: 'Yazılım & Sistemler',
      title: 'Gerçek iş akışları için yazılım',
      subtitle:
        'Masaüstü dosya senkronizasyonu, ajans web platformları ve tekrarlanabilir otomasyon araçları.',
      viewGithub: 'GitHub Profili',
      featuredLabel: 'Öne Çıkan Sistem',
      architectureTitle: 'Senkronizasyon Akışı',
      architectureSteps: [
        {
          code: '01',
          label: 'Yerel Yaratıcı Klasörler',
          detail: 'Aktif proje ve baskı dizinleri',
        },
        {
          code: '02',
          label: 'Tek Yönlü Fark Motoru',
          detail: 'Rust tabanlı dosya tarama',
        },
        {
          code: '03',
          label: 'Google Drive Korunan Ağaç',
          detail: 'Dizin hiyerarşisi bozulmaz',
        },
      ],
    },
    craft: {
      index: '03',
      eyebrow: 'Çalışma Alanları',
      title: 'Baskıdan arayüze bütünleşik üretim',
      subtitle:
        'Görsel kimlik, frontend mühendisliği ve özel araç üretimini tek çalışma disiplininde birleştiriyorum.',
      stackLabel: 'Temel Araç Seti',
      studioBadge: 'Kurucu Stüdyo',
      blueprintLabel: 'Kayıt Çerçevesi · CMYK / Grid',
    },
    hairline: {
      eyebrow: 'İnteraktif Etüt',
      title: 'İnteraktif Stüdyo Katmanları — Baskıdan Arayüze ve Koda',
      description:
        'İmleci izometrik katmanlar üzerinde gezdirerek baskı öncesi plakası, arayüz ızgarası ve yazılım modülleri arasındaki ayrımı inceleyin.',
      hint: 'Katmanları ayırmak için imleci figür üzerinde gezdirin',
      playTour: 'Tam Ekran / Turu Oynat',
      iframeTitle: 'Stüdyo katmanları interaktif izometrik figürü',
    },
    experience: {
      index: '04',
      eyebrow: 'Özgeçmiş & Nitelikler',
      title: 'Deneyim, eğitim ve gönüllü roller',
      subtitle:
        'Endüstriyel baskı öncesi üretimi, bağımsız stüdyo yönetimi, grafik eğitimi ve topluluk koordinasyonu.',
      viewLinkedin: 'LinkedIn Profili',
      types: {
        experience: 'Deneyim',
        education: 'Eğitim',
        volunteer: 'Gönüllü',
      },
      certificationsTitle: 'Doğrulanmış Sertifikalar',
      certificationsSubtitle: 'Halk Eğitim Merkezi · 2025',
      languagesTitle: 'Diller',
    },
    footer: {
      eyebrow: 'İletişim',
      statement: 'Birlikte üretelim',
      subtext:
        'Marka kimliği, web arayüzleri, özel araç geliştirme veya Mutfak Ajans iş birlikleri için doğrudan ulaşabilirsiniz.',
      sendEmail: 'E-posta Gönder',
      copyEmail: 'E-postayı Kopyala',
      copied: 'Kopyalandı',
      copyFailed: 'Kopyalanamadı',
      localTimeLabel: 'İzmir Yerel Saati',
      linksLabel: 'Bağlantılar',
      copyright: '© 2026 M. Burak Yurday',
    },
  },
  en: {
    a11y: {
      skipToContent: 'Skip to content',
      externalLink: 'Opens in a new tab',
    },
    nav: {
      design: 'Design',
      engineering: 'Engineering',
      craft: 'Craft',
      experience: 'Experience',
      contact: 'Contact',
      locationShort: 'İzmir, TR',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageSwitchLabel: 'Language switcher',
    },
    hero: {
      eyebrow: 'M. Burak Yurday · İzmir, TR',
      title: 'Design with intention, build with purpose',
      description:
        'Creative developer working at the intersection of graphic design, interface engineering, and desktop tooling. Practicing pre-press reprography at SAUERESSIG while building digital products through Mutfak Ajans.',
      primaryCta: 'View Works',
      secondaryCta: 'Get in Touch',
      avatarAlt: 'Portrait of M. Burak Yurday',
      chips: ['Figma', 'Next.js', 'Rust / Tauri', 'Pre-Press'],
      proofItems: [
        '8 Behance Projects',
        'Founder of Mutfak Ajans',
        'SAUERESSIG Reprographer',
        'Rust · Next.js · Figma',
      ],
    },
    design: {
      index: '01',
      eyebrow: 'Selected Design',
      title: 'Brand, editorial, and print archive',
      subtitle:
        'Selected Behance projects spanning institutional identity, book covers, editorial spreads, and print packaging.',
      viewProfile: 'Behance Profile',
      filters: {
        all: 'All',
        brand: 'Brand & Logo',
        editorial: 'Editorial & Print',
        packaging: 'Packaging & Poster',
      },
      openWork: 'Inspect work',
      modal: {
        close: 'Close dialog',
        yearLabel: 'Year',
        categoryLabel: 'Category',
        toolsLabel: 'Tools',
        viewOnBehance: 'View on Behance',
      },
    },
    engineering: {
      index: '02',
      eyebrow: 'Engineering & Systems',
      title: 'Software built for real workflows',
      subtitle:
        'Desktop file synchronization, agency web platforms, and repeatable developer automation.',
      viewGithub: 'GitHub Profile',
      featuredLabel: 'Featured System',
      architectureTitle: 'Synchronization Flow',
      architectureSteps: [
        {
          code: '01',
          label: 'Local Creative Folders',
          detail: 'Active project directories',
        },
        {
          code: '02',
          label: 'One-Way Diff Engine',
          detail: 'Rust filesystem comparison',
        },
        {
          code: '03',
          label: 'Google Drive Preserved Tree',
          detail: 'Exact folder hierarchy kept',
        },
      ],
    },
    craft: {
      index: '03',
      eyebrow: 'Disciplines & Craft',
      title: 'Integrated craft from print to code',
      subtitle:
        'Uniting visual identity, frontend engineering, and custom desktop tooling within one studio discipline.',
      stackLabel: 'Core Stack',
      studioBadge: 'Founder Studio',
      blueprintLabel: 'Registration Frame · CMYK / Grid',
    },
    hairline: {
      eyebrow: 'Interactive Study',
      title: 'Interactive Studio Layers — From Pre-Press to Interface and Code',
      description:
        'Move the pointer across the isometric figure to inspect how the pre-press plate, interface grid, and code modules separate.',
      hint: 'Move the pointer over the figure to inspect each layer',
      playTour: 'Full Screen / Play Tour',
      iframeTitle: 'Interactive isometric studio layers figure',
    },
    experience: {
      index: '04',
      eyebrow: 'Experience & Credentials',
      title: 'Experience, education, and community',
      subtitle:
        'Industrial pre-press production, independent studio leadership, graphic design education, and volunteer coordination.',
      viewLinkedin: 'LinkedIn Profile',
      types: {
        experience: 'Experience',
        education: 'Education',
        volunteer: 'Volunteer',
      },
      certificationsTitle: 'Verified Certifications',
      certificationsSubtitle: 'Halk Eğitim Merkezi · 2025',
      languagesTitle: 'Languages',
    },
    footer: {
      eyebrow: 'Contact',
      statement: "Let's build something deliberate",
      subtext:
        'Reach out directly for brand identity, web interfaces, custom tooling, or collaborations through Mutfak Ajans.',
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      copyFailed: 'Copy failed',
      localTimeLabel: 'İzmir Local Time',
      linksLabel: 'Links',
      copyright: '© 2026 M. Burak Yurday',
    },
  },
};
