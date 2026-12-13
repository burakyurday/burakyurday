export type LocalizedString = { tr: string; en: string };

export type DesignCategory = 'all' | 'brand' | 'editorial' | 'packaging';

export interface DesignWork {
  id: string;
  index: string;
  title: LocalizedString;
  category: Exclude<DesignCategory, 'all'>;
  categoryLabel: LocalizedString;
  year: string;
  image: string;
  url: string;
  summary: LocalizedString;
  tools: string[];
  featured?: boolean;
  aspect?: 'wide' | 'standard' | 'tall';
}

export interface SoftwareProject {
  id: string;
  index: string;
  name: string;
  tagline: LocalizedString;
  description: LocalizedString;
  stack: string[];
  url: string;
  urlLabel: LocalizedString;
  status: LocalizedString;
  featured?: boolean;
  metricsNote?: LocalizedString;
}

export interface ServiceCapability {
  id: string;
  index: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  tags: string[];
  variant: 'wide' | 'medium' | 'tall';
  ctaUrl?: string;
  ctaLabel?: LocalizedString;
}

export interface TimelineItem {
  id: string;
  period: LocalizedString;
  role: LocalizedString;
  organization: string;
  location: LocalizedString;
  summary: LocalizedString;
  type: 'experience' | 'education' | 'volunteer';
  url?: string;
}

export interface CertificationItem {
  id: string;
  title: LocalizedString;
  issuer: string;
  date: LocalizedString;
  credentialId: string;
}

export interface LanguageSpoken {
  name: LocalizedString;
  level: LocalizedString;
}

export const PROFILE = {
  name: 'M. Burak Yurday',
  shortName: 'Burak Yurday',
  mark: 'burak.',
  email: 'mehmetburakyurday@gmail.com',
  location: { tr: 'İzmir, Türkiye', en: 'İzmir, Turkey' } as LocalizedString,
  links: {
    behance: 'https://www.behance.net/burakyurdayy',
    github: 'https://github.com/burakyurday',
    linkedin: 'https://www.linkedin.com/in/burakyurday/',
    agency: 'https://mutfakajans.com.tr',
    website: 'https://www.burakyurday.com.tr',
  },
};

export const DESIGN_WORKS: DesignWork[] = [
  {
    id: 'sehit-ahmet-oruc-logo',
    index: '01',
    title: {
      tr: 'Şehit Ahmet Oruç Ortaokulu — Logo Redesign',
      en: 'Şehit Ahmet Oruç Middle School — Logo Redesign',
    },
    category: 'brand',
    categoryLabel: {
      tr: 'Marka & Logo',
      en: 'Brand & Logo',
    },
    year: '2026',
    image: '/works/sehit-ahmet-oruc-logo.webp',
    url: 'https://www.behance.net/gallery/251499047/Sehit-Ahmet-Oruc-Ortaokulu-Logo-Redesign',
    summary: {
      tr: 'Kurumsal amblemin geometrik dengesini sadeleştiren, baskı ve dijital mecralarda küçük boyutlarda dahi okunabilir kalan vektör logo yenileme çalışması.',
      en: 'Vector identity redesign refining emblem geometry and optical proportion for clear legibility across print stationery and digital applications.',
    },
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    featured: true,
    aspect: 'wide',
  },
  {
    id: 'nutuk-kitap-kapagi',
    index: '02',
    title: {
      tr: 'Fotoğraflarla Nutuk – Kitap Kapağı Tasarımı',
      en: 'Nutuk in Photographs — Book Cover Design',
    },
    category: 'editorial',
    categoryLabel: {
      tr: 'Editoryal & Baskı',
      en: 'Editorial & Print',
    },
    year: '2026',
    image: '/works/nutuk-kitap-kapagi.webp',
    url: 'https://www.behance.net/gallery/250859065/Fotograflarla-Nutuk-Kitap-Kapag-Tasarm',
    summary: {
      tr: 'Arşiv fotoğraflarını ölçülü tipografik hiyerarşi, sırt oranları ve baskı öncesi kâğıt kontrastı ile bir araya getiren editoryal kitap kapağı tasarımı.',
      en: 'Editorial book cover pairing archival photography with disciplined typographic hierarchy, spine proportion, and print-ready tonal contrast.',
    },
    tools: ['Adobe Photoshop', 'Adobe InDesign', 'Adobe Illustrator'],
    featured: true,
    aspect: 'standard',
  },
  {
    id: 'hakimiyet-davetiye',
    index: '03',
    title: {
      tr: 'Hakimiyet Basın Onur Gecesi 2026 – Davetiye Tasarımı',
      en: 'Hakimiyet Press Honor Night 2026 — Invitation Design',
    },
    category: 'editorial',
    categoryLabel: {
      tr: 'Editoryal & Baskı',
      en: 'Editorial & Print',
    },
    year: '2026',
    image: '/works/hakimiyet-davetiye.webp',
    url: 'https://www.behance.net/gallery/250858737/Hakimiyet-Basn-Onur-Gecesi-2026-Davetiye-Tasarm',
    summary: {
      tr: 'Tören kimliğine uygun sakin oranlar, net bilgi hiyerarşisi ve kesim payı hassasiyetiyle hazırlanmış basılı davetiye düzenlemesi.',
      en: 'Formal ceremony print invitation structured around clear information hierarchy, measured grid margins, and press-ready trim tolerances.',
    },
    tools: ['Adobe InDesign', 'Adobe Illustrator'],
    aspect: 'standard',
  },
  {
    id: 'rock-dergi',
    index: '04',
    title: {
      tr: "Rock'ın Türk Çocukları (Dergi Tasarımı)",
      en: "Rock'ın Türk Çocukları — Editorial Magazine",
    },
    category: 'editorial',
    categoryLabel: {
      tr: 'Editoryal & Baskı',
      en: 'Editorial & Print',
    },
    year: '2025',
    image: '/works/rock-dergi.webp',
    url: 'https://www.behance.net/gallery/242345665/Rockn-Tuerk-Cocuklar-Dergi-Calsmas',
    summary: {
      tr: 'Modüler sütun ızgarası, başlık temposu ve tam sayfa fotoğraf kurgusuyla ritim kazanan çok sayfalı müzik dergisi mizanpajı.',
      en: 'Multi-page music magazine layout built on a modular column grid, balancing expressive display headlines with paced documentary photography.',
    },
    tools: ['Adobe InDesign', 'Adobe Photoshop'],
    aspect: 'wide',
  },
  {
    id: 'vitamin-etiketi',
    index: '05',
    title: {
      tr: 'Vitamin Etiketi Tasarımı',
      en: 'Vitamin Supplement Label Design',
    },
    category: 'packaging',
    categoryLabel: {
      tr: 'Ambalaj & Afiş',
      en: 'Packaging & Poster',
    },
    year: '2025',
    image: '/works/vitamin-etiketi.webp',
    url: 'https://www.behance.net/gallery/242843523/Vitamin-Etiketi-Tasarm',
    summary: {
      tr: 'İçerik tablosu okunabilirliği, bıçak izi sınırları ve raf görünürlüğünü dengeli bir renk sisteminde birleştiren ambalaj etiketi çalışması.',
      en: 'Packaging label layout unifying product hierarchy, nutrition legibility, dieline margins, and controlled color separation for print.',
    },
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    aspect: 'standard',
  },
  {
    id: 'sennheiser-reklam',
    index: '06',
    title: {
      tr: 'Sennheiser Dergi Reklam Çalışması',
      en: 'Sennheiser — Print Magazine Advertisement',
    },
    category: 'editorial',
    categoryLabel: {
      tr: 'Editoryal & Baskı',
      en: 'Editorial & Print',
    },
    year: '2025',
    image: '/works/sennheiser-reklam.webp',
    url: 'https://www.behance.net/gallery/242338173/Sennheiser-Dergi-Reklam-Calsmas',
    summary: {
      tr: 'Ürün formunu öne çıkaran koyu stüdyo ışığı, akustik sadelik ve ölçülü metin yerleşimiyle kurgulanan basılı dergi reklam etüdü.',
      en: 'Conceptual print magazine study centered on dark studio lighting, product silhouette clarity, and restrained typographic framing.',
    },
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    aspect: 'standard',
  },
  {
    id: 'duvar-takvimi',
    index: '07',
    title: {
      tr: 'Duvar Takvimi Çalışması',
      en: 'Wall Calendar Print Study',
    },
    category: 'editorial',
    categoryLabel: {
      tr: 'Editoryal & Baskı',
      en: 'Editorial & Print',
    },
    year: '2025',
    image: '/works/duvar-takvimi.webp',
    url: 'https://www.behance.net/gallery/242346373/Duvar-Takvimi-Calsmas',
    summary: {
      tr: 'Uzaktan okunabilir rakam dizilimi, düzenli aylık ızgara ritmi ve baskı kesim standartlarına uygun duvar takvimi tasarımı.',
      en: 'Structured wall calendar design emphasizing distance legibility, tabular date grids, and clean print finishing geometry.',
    },
    tools: ['Adobe InDesign', 'Adobe Illustrator'],
    aspect: 'standard',
  },
  {
    id: '19-mayis-afis',
    index: '08',
    title: {
      tr: '19 Mayıs Afiş Çalışması',
      en: '19 May Commemorative Poster',
    },
    category: 'packaging',
    categoryLabel: {
      tr: 'Ambalaj & Afiş',
      en: 'Packaging & Poster',
    },
    year: '2025',
    image: '/works/19-mayis-afis.webp',
    url: 'https://www.behance.net/gallery/242339995/19-Mays-Afis-Calsmas',
    summary: {
      tr: 'Yüksek kontrastlı kompozisyon, sade siluet kullanımı ve büyük ölçekli sergi baskısına uygun başlık kurgusuyla hazırlanan anma afişi.',
      en: 'Commemorative poster built around high-contrast visual framing, clear silhouette anchors, and large-format display typography.',
    },
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    aspect: 'standard',
  },
];

export const SOFTWARE_PROJECTS: SoftwareProject[] = [
  {
    id: 'mutfak-sync',
    index: '01',
    name: 'Mutfak Sync',
    tagline: {
      tr: 'Yaratıcı ekipler için tek yönlü masaüstü yedekleme',
      en: 'One-way desktop backup for creative teams',
    },
    description: {
      tr: 'Yerel proje klasörlerini mevcut dizin yapısını koruyarak Google Drive üzerine tek yönlü yedekleyen, Rust ve Tauri tabanlı çapraz platform masaüstü uygulaması.',
      en: 'Cross-platform desktop backup utility built with Rust and Tauri for creative teams, providing one-way Google Drive synchronization with full folder structure preservation.',
    },
    stack: ['Rust', 'Tauri', 'React', 'TypeScript'],
    url: 'https://github.com/burakyurday/mutfak-sync',
    urlLabel: {
      tr: 'GitHub Deposu',
      en: 'GitHub Repository',
    },
    status: {
      tr: 'Geliştirme Önizlemesi',
      en: 'Development Preview',
    },
    featured: true,
    metricsNote: {
      tr: 'Masaüstü uygulaması · Tek yönlü senkronizasyon',
      en: 'Desktop application · One-way synchronization',
    },
  },
  {
    id: 'mutfak-ajans-web',
    index: '02',
    name: 'Mutfak Ajans Web & CMS',
    tagline: {
      tr: 'Ajans vitrini ve özel içerik yönetim altyapısı',
      en: 'Agency storefront and custom CMS platform',
    },
    description: {
      tr: 'Mutfak Ajans için tasarlanıp geliştirilen, portfolyo projelerini ve hizmet içeriklerini düzenli akışta yayınlayan modern web uygulaması.',
      en: 'Production agency website and custom content management layer built for Mutfak Ajans to publish client work and studio capabilities.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    url: 'https://mutfakajans.com.tr',
    urlLabel: {
      tr: 'Canlı Site',
      en: 'Live Website',
    },
    status: {
      tr: 'Yayında',
      en: 'In Production',
    },
  },
  {
    id: 'sos-bark',
    index: '03',
    name: 'SOS Bark',
    tagline: {
      tr: 'Android’den iPhone’a acil bildirim prototipi',
      en: 'Android-to-iPhone SOS notification prototype',
    },
    description: {
      tr: 'Bark bildirim protokolü aracılığıyla Android cihazlardan iOS cihazlara doğrudan acil durum uyarısı gönderen hafif mobil uygulama prototipi.',
      en: 'Experimental Android prototype delivering direct emergency notifications to iPhone devices through the Bark push protocol.',
    },
    stack: ['Java', 'Android', 'Gradle'],
    url: 'https://github.com/burakyurday/sos-bark',
    urlLabel: {
      tr: 'GitHub Deposu',
      en: 'GitHub Repository',
    },
    status: {
      tr: 'Deneysel Prototip',
      en: 'Experimental Prototype',
    },
  },
  {
    id: 'automated-github-metrics',
    index: '04',
    name: 'Automated GitHub Metrics',
    tagline: {
      tr: 'Zamanlanmış GitHub metrik ve SVG üretim hattı',
      en: 'Scheduled GitHub metrics and SVG pipeline',
    },
    description: {
      tr: 'Kamuya açık GitHub depo ve dil istatistiklerini Python ve GitHub Actions ile otomatik olarak derleyip temiz SVG kartlarına dönüştüren iş akışı.',
      en: 'Automated workflow combining Python and GitHub Actions to compile public repository and language telemetry into clean SVG graphics.',
    },
    stack: ['Python', 'GitHub Actions', 'SVG'],
    url: 'https://github.com/burakyurday/burakyurday',
    urlLabel: {
      tr: 'GitHub Deposu',
      en: 'GitHub Repository',
    },
    status: {
      tr: 'Aktif İş Akışı',
      en: 'Active Workflow',
    },
  },
  {
    id: 'modular-discord-bots',
    index: '05',
    name: 'Modular Discord Bots',
    tagline: {
      tr: 'Modüler komut ve topluluk ekonomi altyapısı',
      en: 'Modular command and community economy bots',
    },
    description: {
      tr: 'Topluluk sunucuları için modüler komut işleyicileri, etkileşimli ekonomi akışları ve olay yönetimi sunan Node.js tabanlı açık kaynak bot mimarisi.',
      en: 'Open-source Node.js bot architecture featuring modular command handlers, community economy mechanics, and structured event dispatch.',
    },
    stack: ['Node.js', 'JavaScript', 'discord.js'],
    url: 'https://github.com/burakyurday/discord-economy-bot',
    urlLabel: {
      tr: 'GitHub Deposu',
      en: 'GitHub Repository',
    },
    status: {
      tr: 'Açık Kaynak',
      en: 'Open Source',
    },
  },
];

export const CAPABILITIES: ServiceCapability[] = [
  {
    id: 'brand-prepress',
    index: '01',
    title: {
      tr: 'Marka Kimliği & Baskı Öncesi',
      en: 'Brand Identity & Pre-Press',
    },
    subtitle: {
      tr: 'Görsel sistemler, editoryal düzen ve reprografi hassasiyeti',
      en: 'Visual systems, editorial layout, and reprographic accuracy',
    },
    description: {
      tr: 'Logo tasarımı, ambalaj etiketleri, basılı yayınlar ve endüstriyel baskı hatlarına hazır renk ayrımı ile teknik dosya hazırlığı.',
      en: 'Logo systems, packaging labels, editorial layouts, and color-separated technical artwork prepared for reliable print production.',
    },
    tags: ['Logo & Identity', 'Editorial', 'Packaging', 'Pre-Press'],
    variant: 'wide',
  },
  {
    id: 'ui-frontend',
    index: '02',
    title: {
      tr: 'UI/UX & Frontend Mühendisliği',
      en: 'UI/UX & Frontend Engineering',
    },
    subtitle: {
      tr: 'Tasarım sistemlerinden hızlı web arayüzlerine',
      en: 'From component systems to production web interfaces',
    },
    description: {
      tr: 'Figma’da kurgulanan tipografi ve bileşen mimarisini React, Next.js ve TypeScript ile erişilebilir ve bakımı kolay arayüzlere dönüştürme.',
      en: 'Translating Figma typography and component architecture into responsive, maintainable interfaces with React, Next.js, and TypeScript.',
    },
    tags: ['Figma', 'Next.js', 'React', 'TypeScript'],
    variant: 'medium',
  },
  {
    id: 'desktop-automation',
    index: '03',
    title: {
      tr: 'Masaüstü & Otomasyon Araçları',
      en: 'Desktop & Automation Tools',
    },
    subtitle: {
      tr: 'Yaratıcı iş akışları için odaklı yazılımlar',
      en: 'Focused software for practical creative workflows',
    },
    description: {
      tr: 'Dosya senkronizasyonu, yerel veritabanları ve tekrarlayan ekip süreçleri için Rust, Tauri, SQLite ve Python tabanlı araç geliştirme.',
      en: 'Custom utilities for file synchronization, local persistence, and team automation built with Rust, Tauri, SQLite, and Python.',
    },
    tags: ['Rust', 'Tauri', 'SQLite', 'Python'],
    variant: 'medium',
  },
  {
    id: 'mutfak-ajans-studio',
    index: '04',
    title: {
      tr: 'Mutfak Ajans',
      en: 'Mutfak Ajans',
    },
    subtitle: {
      tr: 'Kurucu Stüdyo · Tasarım & Dijital Ürünler',
      en: 'Founder Studio · Design & Digital Products',
    },
    description: {
      tr: 'Marka kimliği, web platformları ve yaratıcı ekipler için pratik yazılım ürünlerini tek çatı altında üreten bağımsız stüdyo.',
      en: 'Independent creative and software studio uniting brand identity, web platforms, and practical tools built for modern teams.',
    },
    tags: ['Brand Systems', 'Web & CMS', 'Creative Tools', 'İzmir'],
    variant: 'tall',
    ctaUrl: 'https://mutfakajans.com.tr',
    ctaLabel: {
      tr: 'mutfakajans.com.tr',
      en: 'mutfakajans.com.tr',
    },
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'saueressig-group',
    period: {
      tr: 'Eyl 2026 — Günümüz',
      en: 'Sep 2026 — Present',
    },
    role: {
      tr: 'Reprographer',
      en: 'Reprographer',
    },
    organization: 'SAUERESSIG Group',
    location: {
      tr: 'İzmir, Türkiye',
      en: 'İzmir, Turkey',
    },
    summary: {
      tr: 'Ambalaj ve endüstriyel baskı süreçleri için renk ayrımı, baskı öncesi teknik dosya hazırlığı ve reprografi kalite kontrolü.',
      en: 'Color separation, technical pre-press file preparation, and reprographic quality control for industrial packaging workflows.',
    },
    type: 'experience',
  },
  {
    id: 'mutfak-ajans',
    period: {
      tr: 'Devam Ediyor',
      en: 'Ongoing',
    },
    role: {
      tr: 'Kurucu & Kreatif Geliştirici',
      en: 'Founder & Creative Developer',
    },
    organization: 'Mutfak Ajans',
    location: {
      tr: 'İzmir, Türkiye',
      en: 'İzmir, Turkey',
    },
    summary: {
      tr: 'Marka kimliği, web platformları, özel içerik yönetim sistemleri ve yaratıcı ekipler için masaüstü araçlarının tasarım ve geliştirme yönetimi.',
      en: 'Directing brand identity systems, web platforms, custom CMS builds, and desktop utilities for creative production teams.',
    },
    type: 'experience',
    url: 'https://mutfakajans.com.tr',
  },
  {
    id: 'suzan-divrik-mtal',
    period: {
      tr: '2023 — Günümüz',
      en: '2023 — Present',
    },
    role: {
      tr: 'Grafik Tasarım ve Fotoğrafçılık',
      en: 'Graphic Design & Photography',
    },
    organization: 'Suzan Divrik MTAL',
    location: {
      tr: 'İzmir, Türkiye',
      en: 'İzmir, Turkey',
    },
    summary: {
      tr: 'Erasmus+ Öğrenci Komisyonu Başkanı ve Bölüm Temsilcisi. Tipografi, editoryal baskı, fotoğrafçılık ve görsel iletişim eğitimi.',
      en: 'Erasmus+ Student Commission President and Department Representative. Formal training in typography, print production, and photography.',
    },
    type: 'education',
  },
  {
    id: 'esn-turkiye',
    period: {
      tr: 'Eki 2024 — Haz 2026',
      en: 'Oct 2024 — Jun 2026',
    },
    role: {
      tr: 'Gönüllü Koordinatör',
      en: 'Volunteer Coordinator',
    },
    organization: 'Erasmus Student Network Türkiye',
    location: {
      tr: 'Türkiye',
      en: 'Turkey',
    },
    summary: {
      tr: 'Ulusal öğrenci ağı etkinliklerinde gönüllü ekip koordinasyonu ve görsel iletişim süreçlerinin desteklenmesi.',
      en: 'Coordinated volunteer operations and visual communication materials across student network activities.',
    },
    type: 'volunteer',
  },
  {
    id: 'kuzey-yildizi',
    period: {
      tr: 'Eyl 2026 — Günümüz',
      en: 'Sep 2026 — Present',
    },
    role: {
      tr: 'Gönüllü Koordinatör',
      en: 'Volunteer Coordinator',
    },
    organization: 'Kuzey Yıldızı Eğitim ve Kültür Derneği',
    location: {
      tr: 'İzmir, Türkiye',
      en: 'İzmir, Turkey',
    },
    summary: {
      tr: 'Eğitim ve kültür odaklı topluluk çalışmalarında gönüllü organizasyon, planlama ve iletişim koordinasyonu.',
      en: 'Supporting volunteer coordination, program logistics, and community communication for education and culture initiatives.',
    },
    type: 'volunteer',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'hem-proje-hazirlama',
    title: {
      tr: 'Proje Hazırlama Teknikleri',
      en: 'Project Preparation Techniques',
    },
    issuer: 'Halk Eğitim Merkezi',
    date: { tr: '2025', en: '2025' },
    credentialId: 'MEB-HEM · 2025-01',
  },
  {
    id: 'hem-robotik-kodlama',
    title: {
      tr: 'Blok Tabanlı Robotik ve Kodlama',
      en: 'Block-Based Robotics and Coding',
    },
    issuer: 'Halk Eğitim Merkezi',
    date: { tr: '2025', en: '2025' },
    credentialId: 'MEB-HEM · 2025-02',
  },
  {
    id: 'hem-sistem-bakim',
    title: {
      tr: 'Bilgisayar Sistem Bakım Onarım',
      en: 'Computer System Maintenance & Repair',
    },
    issuer: 'Halk Eğitim Merkezi',
    date: { tr: '2025', en: '2025' },
    credentialId: 'MEB-HEM · 2025-03',
  },
  {
    id: 'hem-ilk-yardim',
    title: {
      tr: 'Ailede İlk Yardım',
      en: 'Family First Aid',
    },
    issuer: 'Halk Eğitim Merkezi',
    date: { tr: '2025', en: '2025' },
    credentialId: 'MEB-HEM · 2025-04',
  },
];

export const LANGUAGES_SPOKEN: LanguageSpoken[] = [
  {
    name: { tr: 'Türkçe', en: 'Turkish' },
    level: { tr: 'Anadil', en: 'Native' },
  },
  {
    name: { tr: 'İngilizce', en: 'English' },
    level: { tr: 'Mesleki Çalışma', en: 'Limited Working' },
  },
  {
    name: { tr: 'Almanca', en: 'German' },
    level: { tr: 'Başlangıç', en: 'Elementary' },
  },
];

export const CORE_STACK: string[] = [
  'Figma',
  'Illustrator',
  'Photoshop',
  'InDesign',
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Rust',
  'Tauri',
  'Supabase',
  'SQLite',
];
