export type Locale = 'tr' | 'en';

export type ProjectId =
  | 'atlas'
  | 'mira'
  | 'monitoring-system'
  | 'dresscode'
  | 'weather-anomaly'
  | 'event-ticket';

export type ProjectCategory = 'all' | 'ai' | 'web' | 'mobile';

export interface ProfileConfig {
  fullName: string;
  shortName: string;
  handle: string;
  /**
   * Portre eklemek için görseli `public/portrait.jpg` olarak kaydet
   * ve burayı `'./portrait.jpg'` yap. `null` iken "Şu an" kartı görünür.
   */
  avatarSrc: string | null;
  githubUrl: string;
  githubLabel: string;
  /** Ana e-posta (iletişim formu da buraya açılır) */
  email: string;
  /** İkinci / üniversite e-postası */
  schoolEmail: string;
  /** Doldurulduğunda iletişimde LinkedIn satırı görünür */
  linkedinUrl: string;
  linkedinLabel: string;
  /** CV PDF'ini `public/cv.pdf` olarak ekleyip `'./cv.pdf'` verebilirsin */
  cvUrl: string;
  /** Opsiyonel, örn. '2023 — 2027' */
  educationPeriod: string;
  /** Opsiyonel, örn. '3.50 / 4.00' */
  gpa: string;
}

export const profile: ProfileConfig = {
  fullName: 'Elif İklim Özbey',
  shortName: 'iklim',
  handle: 'iklimozbey',
  avatarSrc: null,
  githubUrl: 'https://github.com/iklimozbey',
  githubLabel: 'github.com/iklimozbey',
  email: 'iklimozbey8@gmail.com',
  schoolEmail: 'iklim.ozbey@ug.bilkent.edu.tr',
  linkedinUrl: '',
  linkedinLabel: '',
  cvUrl: '',
  educationPeriod: '',
  gpa: '',
};

export interface ProjectItem {
  id: ProjectId;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: string;
  subtitle: string;
  year: string;
  kind: string;
  role: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  repoUrl: string;
  repoLabel: string;
  footnote?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  focus: string[];
  summary: string;
}

export interface StackTag {
  name: string;
  projects?: ProjectId[];
  note?: string;
}

export interface StackGroup {
  label: string;
  items: StackTag[];
}

export interface LocaleContent {
  metaTitle: string;
  skipToContent: string;
  nav: {
    projects: string;
    experience: string;
    about: string;
    contact: string;
    switchLangLabel: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    openMenu: string;
    closeMenu: string;
    city: string;
  };
  hero: {
    kicker: string;
    lead: string;
    primaryCta: string;
    emailCta: string;
    cvCta: string;
    internshipsLabel: string;
    internshipsSub: string;
    internshipsAction: string;
    nowLabel: string;
    nowTitle: string;
    nowSub: string;
    nowAction: string;
    focusLabel: string;
    focusItems: string[];
    projectsLabel: string;
    projectsValue: string;
    locationLabel: string;
    locationValue: string;
  };
  projects: {
    title: string;
    subtitle: string;
    viewReel: string;
    viewGrid: string;
    prevLabel: string;
    nextLabel: string;
    dragHint: string;
    openLabel: string;
    drawer: {
      close: string;
      role: string;
      year: string;
      repo: string;
      highlights: string;
      stack: string;
      openRepo: string;
      prev: string;
      next: string;
    };
    items: ProjectItem[];
  };
  experience: {
    title: string;
    workSub: string;
    eduSub: string;
    eduTag: string;
    university: string;
    degree: string;
    faculty: string;
    location: string;
    gpaLabel: string;
    courses: string[];
    items: ExperienceItem[];
  };
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    stackTitle: string;
    stackHint: string;
    stackGroups: StackGroup[];
    languagesLabel: string;
    languages: string[];
  };
  contact: {
    title: string;
    headline: string;
    github: string;
    email: string;
    schoolEmail: string;
    linkedin: string;
    location: string;
    locationValue: string;
    copy: string;
    copied: string;
    writeBtn: string;
    cancelBtn: string;
    form: {
      name: string;
      email: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      note: string;
      sent: string;
    };
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export const content: Record<Locale, LocaleContent> = {
  tr: {
    metaTitle: 'iklim — Elif İklim Özbey',
    skipToContent: 'İçeriğe geç',
    nav: {
      projects: 'Projeler',
      experience: 'Deneyim',
      about: 'Hakkımda',
      contact: 'İletişim',
      switchLangLabel: 'Switch to English',
      toggleThemeLight: 'Açık tema',
      toggleThemeDark: 'Koyu tema',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
      city: 'Ankara',
    },
    hero: {
      kicker: 'Bilkent CTIS · Ankara',
      lead: 'Yazılım, yapay zekâ ve kullanması rahat arayüzler üzerine çalışıyorum.',
      primaryCta: 'Projelere bak',
      emailCta: 'E-posta',
      cvCta: 'CV',
      internshipsLabel: 'Stajlar',
      internshipsSub: 'İzleme, ağ, Linux · Full-stack, Playwright',
      internshipsAction: 'İncele',
      nowLabel: 'Şu an',
      nowTitle: 'Atlas',
      nowSub: 'Bitirme projesi · 5 kişi',
      nowAction: 'Aç',
      focusLabel: 'Odak',
      focusItems: ['Full-stack', 'Yapay zekâ', 'Test'],
      projectsLabel: 'Seçili işler',
      projectsValue: '06 depo',
      locationLabel: 'Konum',
      locationValue: 'Ankara, TR',
    },
    projects: {
      title: 'Projeler',
      subtitle: 'GitHub’daki okul ve kişisel işlerimden bir seçki. Kaydır ya da detay için öndeki karta tıkla.',
      viewReel: 'Kaydır',
      viewGrid: 'Izgara',
      prevLabel: 'Önceki proje',
      nextLabel: 'Sonraki proje',
      dragHint: 'Sürükle, oklara bas ya da karta tıkla',
      openLabel: 'İncele',
      drawer: {
        close: 'Kapat',
        role: 'Rolüm',
        year: 'Yıl',
        repo: 'Depo',
        highlights: 'İçinde neler var',
        stack: 'Teknolojiler',
        openRepo: 'GitHub’da aç',
        prev: 'Önceki',
        next: 'Sonraki',
      },
      items: [
        {
          id: 'atlas',
          index: '01',
          category: 'ai',
          title: 'Atlas',
          subtitle: 'Dağınık notları toplayan bir “ikinci beyin”',
          year: '2026',
          kind: 'Bitirme projesi',
          role: 'Ekip üyesi (5 kişi)',
          summary:
            'Notlara, belgelere ve bağlantılara dağılmış bilgiyi tek yerde toplayan yapay zekâ destekli çalışma alanı. Bilkent’teki bitirme projemiz.',
          overview:
            'React ve TypeScript ile yazılmış bir not editörü, arkada Hono API ve PostgreSQL var. Yapay zekâ bir notu alıp düzenlenebilir bir taslak çıkarıyor; taslak, kullanıcı kaydedene kadar ayrı duruyor. Yani son söz hep kullanıcıda.',
          highlights: [
            'BlockNote tabanlı zengin metin ve Markdown editörü',
            'Hono API, PostgreSQL ve Drizzle ORM',
            'WorkOS ile giriş, HttpOnly çerezle oturum',
            'Notlardan düzenlenebilir yapay zekâ taslakları',
          ],
          stack: ['TypeScript', 'React', 'Hono', 'PostgreSQL', 'Drizzle'],
          image: './projects/atlas.png',
          imageAlt: 'Atlas masaüstü uygulaması: not editörü ve kaynaklı Ask Atlas sohbet paneli',
          repoUrl: 'https://github.com/atlas-depot/atlas',
          repoLabel: 'atlas-depot/atlas',
          footnote: 'Danışman: Serpil Tın',
        },
        {
          id: 'mira',
          index: '02',
          category: 'ai',
          title: 'MIRA',
          subtitle: 'Reklamı değil, kaynağı gösteren alışveriş asistanı',
          year: '2026',
          kind: 'Kişisel proje',
          role: 'Mobil & backend',
          summary:
            'Bir ürünü almadan önce yorumları ve içerikleri tarayıp cilt tipi, hassasiyet ve bütçene göre rapor çıkaran kişisel asistan.',
          overview:
            'Çıkış noktası basit: influencer önerisi yerine kaynağı belli bir cevap. Mobil tarafı React Native ve Expo, arkası FastAPI. Bir ajan web’de arama yapıp bulduklarını kullanıcının profiliyle karşılaştırıyor.',
          highlights: [
            'React Native + Expo (TypeScript), Expo Router',
            'FastAPI, SQLAlchemy ve Alembic',
            'LLM ve web aramasını birleştiren araştırma ajanı',
            'JWT ile giriş, Argon2/Bcrypt ile parola saklama',
          ],
          stack: ['Python', 'FastAPI', 'React Native', 'Expo', 'TypeScript'],
          image: './projects/mira.png',
          imageAlt: 'MIRA mobil uygulama ekranları: asistan, günlük öneri kataloğu ve ürün detay sayfası',
          repoUrl: 'https://github.com/iklimozbey/mira',
          repoLabel: 'iklimozbey/mira',
        },
        {
          id: 'monitoring-system',
          index: '03',
          category: 'web',
          title: 'Monitoring System',
          subtitle: 'Sunucu ve ağ cihazları için izleme paneli',
          year: '2026',
          kind: 'Altyapı',
          role: 'Geliştirici',
          summary:
            'Sunucuları ve ağ cihazlarını takip eden 3 katmanlı Docker paneli. Cihaz düşünce arıza kaydı kendiliğinden açılıyor, geri gelince kapanıyor.',
          overview:
            'Üç parça, hepsi Docker’da: Nginx arkasında bir panel, FastAPI ile yazılmış kontrol servisi ve PostgreSQL. Admin her şeyi yönetebiliyor, izleyici sadece bakabiliyor.',
          highlights: [
            'Docker Compose ile Nginx + FastAPI + PostgreSQL 15',
            'ADMIN ve VIEWER rolleri (yetkisiz isteğe 403)',
            'Cihaz düşünce OPEN, düzelince RESOLVED olan arıza kaydı',
            'CRITICAL etiketli cihazlar için anlık uyarı',
          ],
          stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
          image: './projects/monitoring-system.png',
          imageAlt: 'Monitoring System web paneli: cihaz özet kartları, cihaz tablosu ve açık arıza kayıtları',
          repoUrl: 'https://github.com/iklimozbey/monitoring-system',
          repoLabel: 'iklimozbey/monitoring-system',
        },
        {
          id: 'dresscode',
          index: '04',
          category: 'mobile',
          title: 'DressCode',
          subtitle: 'Havaya bakıp ne giyeceğini öneren gardırop',
          year: '2026',
          kind: 'CTIS 487',
          role: 'Android',
          summary:
            'Kıyafetlerini kaydettiğin, hava durumuna göre kombin öneren Kotlin tabanlı Android uygulaması.',
          overview:
            'Gardırop telefonda Room ile saklanıyor, hava durumu Retrofit ile çekiliyor. Hangi parçayı ne sıklıkla giydiğini gösteren basit istatistikler de var.',
          highlights: [
            'Kotlin ile Android',
            'Hava durumuna göre kombin önerisi',
            'Room ile çevrimdışı gardırop',
            'Retrofit ile dış servis bağlantısı',
          ],
          stack: ['Kotlin', 'Android', 'Room', 'Retrofit'],
          image: './projects/dresscode.png',
          imageAlt: 'DressCode Atelier Android uygulaması logosu',
          repoUrl: 'https://github.com/iklimozbey/ctis487',
          repoLabel: 'iklimozbey/ctis487',
        },
        {
          id: 'weather-anomaly',
          index: '05',
          category: 'ai',
          title: 'Weather Anomaly Agent',
          subtitle: 'Hava durumunda tuhaflık arayan ajan',
          year: '2026',
          kind: 'Veri',
          role: 'Geliştirici',
          summary:
            'Canlı hava verisini çekip kontrol eden, Parquet olarak saklayan ve olağandışı değerleri işaretleyen Python ajanı.',
          overview:
            'Dört adım: veriyi çek, eksik ya da bozuk kayıtları ayıkla, Parquet’e yaz, anomalileri bul. Küçük ama uçtan uca bir veri hattı.',
          highlights: [
            'Canlı hava durumu verisini otomatik çekme',
            'Eksik kayıt ve bütünlük kontrolü',
            'Parquet formatında saklama',
            'İstatistiksel anomali tespiti',
          ],
          stack: ['Python', 'Parquet', 'Veri analizi'],
          image: './projects/weather-anomaly.png',
          imageAlt: 'weather_anomaly_agent GitHub deposu dosya yapısı ve README ekran görüntüsü',
          repoUrl: 'https://github.com/iklimozbey/weather_anomaly_agent',
          repoLabel: 'iklimozbey/weather_anomaly_agent',
        },
        {
          id: 'event-ticket',
          index: '06',
          category: 'web',
          title: 'Event Ticket',
          subtitle: 'Etkinlik ve bilet sitesi',
          year: '2026',
          kind: 'CTIS 256',
          role: 'Ekip üyesi',
          summary:
            'Web programlama dersi için ekipçe yaptığımız, PHP ile yazılmış etkinlik ve bilet sitesi.',
          overview:
            'Etkinlikleri listeleyip bilet alınabilen klasik bir web uygulaması. Sunucu tarafı PHP, arayüz HTML, CSS ve biraz JavaScript.',
          highlights: [
            'PHP ile sunucu tarafı',
            'HTML, CSS ve JavaScript ile arayüz',
            'Ekip çalışması (CTIS 256)',
          ],
          stack: ['PHP', 'JavaScript', 'HTML', 'CSS'],
          image: './projects/event-ticket.webp',
          imageAlt: 'ConcertApp etkinlik ve bilet takip uygulaması ana sayfa ekran görüntüsü',
          repoUrl: 'https://github.com/iklimozbey/ctis256',
          repoLabel: 'iklimozbey/ctis256',
        },
      ],
    },
    experience: {
      title: 'Deneyim & Eğitim',
      workSub: 'Stajlar',
      eduSub: 'Okul',
      eduTag: 'Lisans',
      university: 'Bilkent Üniversitesi',
      degree: 'Bilişim Sistemleri ve Teknolojileri (CTIS)',
      faculty: 'Uygulamalı Bilimler Fakültesi',
      location: 'Ankara',
      gpaLabel: 'GANO',
      courses: ['CTIS 487 · Mobil', 'CTIS 256 · Web', 'Bitirme · Atlas'],
      items: [
        {
          id: 'havelsan',
          company: 'HAVELSAN',
          role: 'Stajyer',
          period: 'Staj',
          location: '',
          focus: ['İzleme sistemleri', 'Ağ', 'Linux'],
          summary:
            'İzleme sistemleri, ağ ve Linux tarafında çalıştım. Sunucuların ve ağ cihazlarının durumunu takip eden sistemlerin nasıl kurulup işletildiğini yakından gördüm.',
        },
        {
          id: 'jotform',
          company: 'Jotform',
          role: 'Stajyer',
          period: 'Staj',
          location: '',
          focus: ['Full-stack', 'Playwright', 'Test otomasyonu'],
          summary:
            'Full-stack geliştirme yaptım ve Playwright ile uçtan uca testler yazdım. Bir özelliği yazmak kadar, sonradan bozulmadığından emin olmanın da ayrı bir iş olduğunu burada anladım.',
        },
      ],
    },
    about: {
      title: 'Hakkımda',
      lead: 'Bir şeyin çalışması yetmiyor; kullanan kişinin rahat etmesi de benim için önemli.',
      paragraphs: [
        'Merhaba, ben İklim. Bilkent’te Bilişim Sistemleri ve Teknolojileri (CTIS) okuyorum. Yazılım yazmayı, son zamanlarda da yapay zekâyı gerçek bir işe yarayacak şekilde kullanmayı seviyorum.',
        'HAVELSAN’da işin altyapı tarafındaydım: izleme sistemleri, ağ ve Linux. Jotform’da ise öbür uçtaydım; full-stack geliştirme yaptım, Playwright ile test yazdım. İki farklı tarafta çalışınca bir ürünün hem kimsenin görmediği hem de herkesin baktığı tarafını tanımış oldum.',
        'Şu sıralar ekipçe bitirme projemiz Atlas’ı geliştiriyoruz. Yanında kendi denemelerim var: alışverişte reklamla gerçeği ayırmaya çalışan MIRA, sunucuları takip eden bir izleme paneli ve hava durumu verisinde tuhaflık arayan küçük bir ajan.',
      ],
      stackTitle: 'Kullandıklarım',
      stackHint: 'Bir etikete tıklayınca ilgili projeyi gösterir.',
      stackGroups: [
        {
          label: 'Diller',
          items: [
            { name: 'Python', projects: ['mira', 'monitoring-system', 'weather-anomaly'] },
            { name: 'TypeScript', projects: ['atlas', 'mira'] },
            { name: 'JavaScript', projects: ['monitoring-system', 'event-ticket'] },
            { name: 'Kotlin', projects: ['dresscode'] },
            { name: 'PHP', projects: ['event-ticket'] },
            { name: 'SQL', projects: ['atlas', 'mira', 'monitoring-system'] },
          ],
        },
        {
          label: 'Web & mobil',
          items: [
            { name: 'React', projects: ['atlas', 'mira'] },
            { name: 'React Native', projects: ['mira'] },
            { name: 'Expo', projects: ['mira'] },
            { name: 'FastAPI', projects: ['mira', 'monitoring-system'] },
            { name: 'Hono', projects: ['atlas'] },
            { name: 'Android', projects: ['dresscode'] },
          ],
        },
        {
          label: 'Altyapı & test',
          items: [
            { name: 'Docker', projects: ['mira', 'monitoring-system'] },
            { name: 'Linux', projects: ['monitoring-system'], note: 'HAVELSAN stajı' },
            { name: 'PostgreSQL', projects: ['atlas', 'mira', 'monitoring-system'] },
            { name: 'Playwright', note: 'Jotform stajı' },
            { name: 'Nginx', projects: ['monitoring-system'] },
            { name: 'Git', projects: ['atlas', 'mira', 'monitoring-system', 'dresscode'] },
          ],
        },
      ],
      languagesLabel: 'Yabancı dil',
      languages: ['Türkçe (ana dil)', 'İngilizce (ileri)'],
    },
    contact: {
      title: 'İletişim',
      headline: 'Bir proje, staj ya da sadece merhaba.',
      github: 'GitHub',
      email: 'E-posta',
      schoolEmail: 'Bilkent',
      linkedin: 'LinkedIn',
      location: 'Konum',
      locationValue: 'Ankara',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      writeBtn: 'Mesaj yaz',
      cancelBtn: 'Vazgeç',
      form: {
        name: 'Adın',
        email: 'E-postan',
        message: 'Mesajın',
        messagePlaceholder: 'Merhaba İklim, ...',
        submit: 'Gönder',
        note: 'Gönder’e basınca e-posta uygulaman mesajın hazır şekilde açılır.',
        sent: 'E-posta uygulaman açıldı.',
      },
    },
    footer: {
      copyright: '© 2026 Elif İklim Özbey',
      backToTop: 'Yukarı',
    },
  },
  en: {
    metaTitle: 'iklim — Elif İklim Özbey',
    skipToContent: 'Skip to content',
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact',
      switchLangLabel: 'Türkçeye geç',
      toggleThemeLight: 'Light theme',
      toggleThemeDark: 'Dark theme',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      city: 'Ankara',
    },
    hero: {
      kicker: 'Bilkent CTIS · Ankara',
      lead: 'I work on software, AI and interfaces that feel easy to use.',
      primaryCta: 'See projects',
      emailCta: 'Email',
      cvCta: 'Resume',
      internshipsLabel: 'Internships',
      internshipsSub: 'Monitoring, Linux · Full-stack, Playwright',
      internshipsAction: 'View',
      nowLabel: 'Right now',
      nowTitle: 'Atlas',
      nowSub: 'Capstone · 5 people',
      nowAction: 'Open',
      focusLabel: 'Focus',
      focusItems: ['Full-stack', 'AI', 'Testing'],
      projectsLabel: 'Selected work',
      projectsValue: '06 repos',
      locationLabel: 'Based in',
      locationValue: 'Ankara, TR',
    },
    projects: {
      title: 'Projects',
      subtitle: 'A few school and personal projects from GitHub. Slide through or click the front card for details.',
      viewReel: 'Slider',
      viewGrid: 'Grid',
      prevLabel: 'Previous project',
      nextLabel: 'Next project',
      dragHint: 'Drag, use arrows, or click a card',
      openLabel: 'Inspect',
      drawer: {
        close: 'Close',
        role: 'My role',
        year: 'Year',
        repo: 'Repo',
        highlights: 'What’s inside',
        stack: 'Built with',
        openRepo: 'Open on GitHub',
        prev: 'Previous',
        next: 'Next',
      },
      items: [
        {
          id: 'atlas',
          index: '01',
          category: 'ai',
          title: 'Atlas',
          subtitle: 'A “second brain” for scattered notes',
          year: '2026',
          kind: 'Capstone',
          role: 'Team member (5 people)',
          summary:
            'An AI-assisted notes workspace that pulls together info scattered across notes, docs and links. Our capstone project at Bilkent.',
          overview:
            'A React/TypeScript note editor backed by a Hono API and PostgreSQL. The AI takes a note and drafts an editable version; the draft stays separate until the user saves it, so the user always has the last word.',
          highlights: [
            'Rich text and Markdown editor built on BlockNote',
            'Hono API, PostgreSQL and Drizzle ORM',
            'WorkOS sign-in, HttpOnly cookie sessions',
            'Editable AI drafts generated from notes',
          ],
          stack: ['TypeScript', 'React', 'Hono', 'PostgreSQL', 'Drizzle'],
          image: './projects/atlas.png',
          imageAlt: 'Atlas desktop workspace showing the note editor and cited Ask Atlas chat panel',
          repoUrl: 'https://github.com/atlas-depot/atlas',
          repoLabel: 'atlas-depot/atlas',
          footnote: 'Supervisor: Serpil Tın',
        },
        {
          id: 'mira',
          index: '02',
          category: 'ai',
          title: 'MIRA',
          subtitle: 'A shopping assistant that shows sources, not ads',
          year: '2026',
          kind: 'Personal',
          role: 'Mobile & backend',
          summary:
            'Reads product reviews and ingredients before you buy, writing a report tailored to your skin type, sensitivities and budget.',
          overview:
            'The idea is simple: a sourced answer instead of an influencer pick. The app is React Native with Expo, the backend is FastAPI, and an agent searches the web and checks what it finds against your profile.',
          highlights: [
            'React Native + Expo (TypeScript), Expo Router',
            'FastAPI, SQLAlchemy and Alembic',
            'Research agent combining an LLM with web search',
            'JWT auth, Argon2/Bcrypt password hashing',
          ],
          stack: ['Python', 'FastAPI', 'React Native', 'Expo', 'TypeScript'],
          image: './projects/mira.png',
          imageAlt: 'MIRA mobile app screens showing the assistant, top picks catalog and product details',
          repoUrl: 'https://github.com/iklimozbey/mira',
          repoLabel: 'iklimozbey/mira',
        },
        {
          id: 'monitoring-system',
          index: '03',
          category: 'web',
          title: 'Monitoring System',
          subtitle: 'A dashboard for servers and network devices',
          year: '2026',
          kind: 'Infrastructure',
          role: 'Developer',
          summary:
            'A 3-tier Docker dashboard tracking servers and network devices. Incidents open automatically on failure and close on recovery.',
          overview:
            'Three pieces, all in Docker: a dashboard behind Nginx, a check service written in FastAPI, and PostgreSQL. Admins can manage everything, viewers can only look.',
          highlights: [
            'Nginx + FastAPI + PostgreSQL 15 with Docker Compose',
            'ADMIN and VIEWER roles (403 for anything else)',
            'Incidents that go OPEN on failure and RESOLVED on recovery',
            'Instant alerts for CRITICAL-tagged devices',
          ],
          stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
          image: './projects/monitoring-system.png',
          imageAlt: 'Monitoring System dashboard with summary KPIs, device list and critical alerts',
          repoUrl: 'https://github.com/iklimozbey/monitoring-system',
          repoLabel: 'iklimozbey/monitoring-system',
        },
        {
          id: 'dresscode',
          index: '04',
          category: 'mobile',
          title: 'DressCode',
          subtitle: 'A wardrobe that checks the weather for you',
          year: '2026',
          kind: 'CTIS 487',
          role: 'Android',
          summary:
            'A Kotlin Android app where you log your clothes and get outfit suggestions based on the weather.',
          overview:
            'The wardrobe is stored on the phone with Room and the weather comes in through Retrofit. There are also simple stats on what you wear and how often.',
          highlights: [
            'Native Android in Kotlin',
            'Weather-based outfit suggestions',
            'Offline wardrobe with Room',
            'External API calls with Retrofit',
          ],
          stack: ['Kotlin', 'Android', 'Room', 'Retrofit'],
          image: './projects/dresscode.png',
          imageAlt: 'DressCode Atelier Android app brand mark',
          repoUrl: 'https://github.com/iklimozbey/ctis487',
          repoLabel: 'iklimozbey/ctis487',
        },
        {
          id: 'weather-anomaly',
          index: '05',
          category: 'ai',
          title: 'Weather Anomaly Agent',
          subtitle: 'An agent that looks for odd weather',
          year: '2026',
          kind: 'Data',
          role: 'Developer',
          summary:
            'A small Python agent that fetches live weather data, validates it, saves it as Parquet and flags unusual readings.',
          overview:
            'Four steps: fetch the data, drop missing or broken records, write to Parquet, find the anomalies. Small, but a complete pipeline end to end.',
          highlights: [
            'Automatic fetching of live weather data',
            'Integrity and missing-record checks',
            'Storage in Parquet',
            'Statistical anomaly detection',
          ],
          stack: ['Python', 'Parquet', 'Data analysis'],
          image: './projects/weather-anomaly.png',
          imageAlt: 'weather_anomaly_agent GitHub repository structure and README screenshot',
          repoUrl: 'https://github.com/iklimozbey/weather_anomaly_agent',
          repoLabel: 'iklimozbey/weather_anomaly_agent',
        },
        {
          id: 'event-ticket',
          index: '06',
          category: 'web',
          title: 'Event Ticket',
          subtitle: 'An events and tickets site',
          year: '2026',
          kind: 'CTIS 256',
          role: 'Team member',
          summary: 'A team-built events and ticketing website written in PHP for a web programming course.',
          overview:
            'A classic web app for browsing events and getting tickets. PHP on the server, HTML, CSS and a bit of JavaScript in the browser.',
          highlights: [
            'Server side in PHP',
            'Frontend in HTML, CSS and JavaScript',
            'Team project (CTIS 256)',
          ],
          stack: ['PHP', 'JavaScript', 'HTML', 'CSS'],
          image: './projects/event-ticket.webp',
          imageAlt: 'ConcertApp event and ticket tracking web app hero screen',
          repoUrl: 'https://github.com/iklimozbey/ctis256',
          repoLabel: 'iklimozbey/ctis256',
        },
      ],
    },
    experience: {
      title: 'Experience & Education',
      workSub: 'Internships',
      eduSub: 'Education',
      eduTag: 'B.S.',
      university: 'Bilkent University',
      degree: 'Information Systems and Technologies (CTIS)',
      faculty: 'Faculty of Applied Sciences',
      location: 'Ankara',
      gpaLabel: 'CGPA',
      courses: ['CTIS 487 · Mobile', 'CTIS 256 · Web', 'Capstone · Atlas'],
      items: [
        {
          id: 'havelsan',
          company: 'HAVELSAN',
          role: 'Intern',
          period: 'Internship',
          location: '',
          focus: ['Monitoring', 'Networking', 'Linux'],
          summary:
            'Worked on monitoring, networking and Linux. Got a close look at how systems that track servers and network devices are set up and run.',
        },
        {
          id: 'jotform',
          company: 'Jotform',
          role: 'Intern',
          period: 'Internship',
          location: '',
          focus: ['Full-stack', 'Playwright', 'Test automation'],
          summary:
            'Did full-stack work and wrote end-to-end tests with Playwright. Learned that making sure a feature doesn’t break later is a job of its own.',
        },
      ],
    },
    about: {
      title: 'About',
      lead: 'Working properly isn’t quite enough for me; it also has to feel comfortable to use.',
      paragraphs: [
        'Hi, I’m İklim. I study Information Systems and Technologies (CTIS) at Bilkent. I like writing software, and lately I like making AI do something actually useful.',
        'At HAVELSAN I was on the infrastructure side: monitoring, networking and Linux. At Jotform I was at the other end, doing full-stack work and writing Playwright tests. Seeing both sides showed me the part of a product nobody sees and the part everybody looks at.',
        'Right now our team is building Atlas, our capstone project. On the side I have my own experiments: MIRA, which tries to separate ads from facts when you shop, a small server monitoring dashboard, and an agent that looks for oddities in weather data.',
      ],
      stackTitle: 'What I use',
      stackHint: 'Click a tag to jump to related projects.',
      stackGroups: [
        {
          label: 'Languages',
          items: [
            { name: 'Python', projects: ['mira', 'monitoring-system', 'weather-anomaly'] },
            { name: 'TypeScript', projects: ['atlas', 'mira'] },
            { name: 'JavaScript', projects: ['monitoring-system', 'event-ticket'] },
            { name: 'Kotlin', projects: ['dresscode'] },
            { name: 'PHP', projects: ['event-ticket'] },
            { name: 'SQL', projects: ['atlas', 'mira', 'monitoring-system'] },
          ],
        },
        {
          label: 'Web & mobile',
          items: [
            { name: 'React', projects: ['atlas', 'mira'] },
            { name: 'React Native', projects: ['mira'] },
            { name: 'Expo', projects: ['mira'] },
            { name: 'FastAPI', projects: ['mira', 'monitoring-system'] },
            { name: 'Hono', projects: ['atlas'] },
            { name: 'Android', projects: ['dresscode'] },
          ],
        },
        {
          label: 'Infra & testing',
          items: [
            { name: 'Docker', projects: ['mira', 'monitoring-system'] },
            { name: 'Linux', projects: ['monitoring-system'], note: 'HAVELSAN internship' },
            { name: 'PostgreSQL', projects: ['atlas', 'mira', 'monitoring-system'] },
            { name: 'Playwright', note: 'Jotform internship' },
            { name: 'Nginx', projects: ['monitoring-system'] },
            { name: 'Git', projects: ['atlas', 'mira', 'monitoring-system', 'dresscode'] },
          ],
        },
      ],
      languagesLabel: 'Spoken',
      languages: ['Turkish (native)', 'English (advanced)'],
    },
    contact: {
      title: 'Contact',
      headline: 'For a project, an internship, or just to say hi.',
      github: 'GitHub',
      email: 'Email',
      schoolEmail: 'Bilkent',
      linkedin: 'LinkedIn',
      location: 'Location',
      locationValue: 'Ankara',
      copy: 'Copy',
      copied: 'Copied',
      writeBtn: 'Write a message',
      cancelBtn: 'Cancel',
      form: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        messagePlaceholder: 'Hi İklim, ...',
        submit: 'Send',
        note: 'Hitting send opens your mail app with the message filled in.',
        sent: 'Your mail app should be open now.',
      },
    },
    footer: {
      copyright: '© 2026 Elif İklim Özbey',
      backToTop: 'Top',
    },
  },
};
