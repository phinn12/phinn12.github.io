import type {
  ArchiveProject,
  ExperienceItem,
  LocalizedList,
  LocalizedString,
  Metric,
  Project,
  ProjectSlug,
  SkillCluster,
} from "./types";

const localized = (en: string, tr: string): LocalizedString => ({ en, tr });

const localizedList = (en: string[], tr: string[]): LocalizedList => ({ en, tr });

const metric = (valueEn: string, valueTr: string, labelEn: string, labelTr: string): Metric => ({
  value: localized(valueEn, valueTr),
  label: localized(labelEn, labelTr),
});

export const siteMeta = {
  name: "Ibrahim Kocak",
  handle: "phinn12",
  siteUrl: "https://phinn12.github.io",
  location: localized("Istanbul, Turkey", "Istanbul, Turkiye"),
  email: "phinn121@gmail.com",
  github: "https://github.com/phinn12",
  linkedin: "https://www.linkedin.com/in/ibrahim-kocak42/",
  cv: "./assets/cv/ibrahim-kocak-cv.pdf",
  socialCard: "./assets/brand/portfolio-social-card.png",
};

export const homeCopy = {
  nav: {
    work: localized("Featured Work", "One Cikan Isler"),
    archive: localized("Archive", "Arsiv"),
    cv: localized("CV", "Ozgecmis"),
    contact: localized("Contact", "Iletisim"),
  },
  heroEyebrow: localized("Systems, routing, realtime products", "Sistemler, rota optimizasyonu, gercek zamanli urunler"),
  heroTitle: localized(
    "I design practical software from low-level systems up to operational products.",
    "Dusuk seviye sistemlerden operasyonel urunlere kadar pratik yazilimlar tasarliyorum."
  ),
  heroSummary: localized(
    "I am a 42 Istanbul software engineering student focused on C/C++, backend architecture, realtime game systems, route optimization, and cross-platform product delivery.",
    "42 Istanbul yazilim ogrencisiyim. C/C++, backend mimarisi, gercek zamanli oyun sistemleri, rota optimizasyonu ve cok platformlu urun gelistirme alanlarina odaklaniyorum."
  ),
  heroCtaPrimary: localized("View Featured Work", "One Cikan Projeleri Incele"),
  heroCtaSecondary: localized("Download CV", "CV Indir"),
  heroCtaGhost: localized("Jump to Contact", "Iletisime Git"),
  aboutTitle: localized("About", "Hakkimda"),
  aboutIntro: localized(
    "My work sits at the point where system constraints meet product behavior. I care about reliability, low-level correctness, and interfaces that help real users finish concrete tasks faster.",
    "Calismalarim sistem kisitlari ile urun davranisinin kesisiminde duruyor. Guvenilirlik, dusuk seviye dogruluk ve gercek kullanicilarin somut isleri daha hizli bitirmesini saglayan arayuzler benim icin temel konu."
  ),
  aboutBody: localizedList(
    [
      "The strongest thread in my portfolio is operational software: routing systems, inventory flows, and multiplayer state handling.",
      "Before switching fully into engineering, I worked in marketplace and online sales operations. That experience still shapes how I define product scope and tradeoffs.",
      "At 42 Istanbul I have been building in C, C++, Unix, networking, algorithms, and concurrent systems while pushing newer full-stack work into TypeScript, Python, Java, Electron, and React Native.",
    ],
    [
      "Portfoyomdeki en guclu hat operasyonel yazilimlar: rota sistemleri, stok akisleri ve multiplayer durum yonetimi.",
      "Muhendisliğe tam gecmeden once pazaryeri ve online satis operasyonlarinda calistim. Kapsam ve trade-off belirleme bicimimi hala bu deneyim etkiliyor.",
      "42 Istanbul'da C, C++, Unix, ag programlama, algoritmalar ve eszamanli sistemler gelistirirken yeni urunlerimde TypeScript, Python, Java, Electron ve React Native kullaniyorum.",
    ]
  ),
  experienceTitle: localized("Experience", "Deneyim"),
  skillsTitle: localized("42 / Skills", "42 / Yetkinlikler"),
  featuredTitle: localized("Featured Work", "One Cikan Isler"),
  archiveTitle: localized("42 Systems Archive", "42 Sistem Arsivi"),
  archiveIntro: localized(
    "Foundational projects where I built the low-level habits behind the newer product work.",
    "Yeni urun islerinin arkasindaki dusuk seviye aliskanliklari kurdugum temel projeler."
  ),
  cvTitle: localized("CV Snapshot", "CV Ozeti"),
  cvBody: localized(
    "This portfolio expands the same throughline visible in my CV: systems programming, operational product thinking, and a bias toward shipping practical software.",
    "Bu portfoy, CV'mde de gorunen ayni cizgiyi genisletiyor: sistem programlama, operasyonel urun dusuncesi ve kullanisli yazilim gonderme odagi."
  ),
  contactTitle: localized("Contact", "Iletisim"),
  contactBody: localized(
    "I am interested in backend, systems, platform, and product engineering work where implementation quality matters.",
    "Implementasyon kalitesinin belirleyici oldugu backend, sistem, platform ve urun muhendisligi isleriyle ilgileniyorum."
  ),
  footer: localized(
    "Built as a static GitHub Pages portfolio with typed content and normalized local media assets.",
    "Typed icerik katmani ve normalize edilmis yerel medya varliklari ile GitHub Pages icin statik olarak olusturuldu."
  ),
};

export const summaryMetrics = [
  metric("3 case studies", "3 case study", "Featured projects", "One cikan proje"),
  metric("57%", "%57", "42 Common Core progress", "42 Common Core ilerleme"),
  metric("2+ years", "2+ yil", "C and low-level development", "C ve dusuk seviye gelistirme"),
  metric("Desktop + Mobile + Backend", "Desktop + Mobile + Backend", "Cross-platform delivery", "Cok platformlu teslim"),
];

export const experienceItems: ExperienceItem[] = [
  {
    period: "2021 - 2023",
    company: "Resanay Accessory / Trendyol Marketplace",
    role: localized("Social Media & Marketplace Applications Manager", "Sosyal Medya ve Pazaryeri Uygulamalari Yoneticisi"),
    bullets: localizedList(
      [
        "Managed product listings, customer communication, and campaign performance.",
        "Worked inside live marketplace constraints rather than only technical abstractions.",
      ],
      [
        "Urun listeleme, musteri iletisimleri ve kampanya performanslarini yonettim.",
        "Sadece teknik soyutlamalarla degil, canli pazaryeri kisitlariyla calistim.",
      ]
    ),
  },
  {
    period: "2019 - 2021",
    company: "Noyipa LTD. STI.",
    role: localized("Online Sales Manager", "Online Satis Yoneticisi"),
    bullets: localizedList(
      [
        "Oversaw online sales operations, customer coordination, and logistics handling.",
        "Built the operational perspective that later fed directly into routing and inventory products.",
      ],
      [
        "Online satis operasyonlari, musteri koordinasyonu ve lojistik sureclerini yonettim.",
        "Daha sonra rota ve stok urunlerine tasinan operasyonel bakis acisini bu donemde kazandim.",
      ]
    ),
  },
];

export const skillClusters: SkillCluster[] = [
  {
    title: localized("Systems Programming", "Sistem Programlama"),
    items: ["C", "C++", "Unix", "Memory management", "Multithreading", "Data structures"],
  },
  {
    title: localized("Product Engineering", "Urun Muhendisligi"),
    items: ["TypeScript", "Python", "Java", "Fastify", "Spring Boot", "SQLite", "PostgreSQL"],
  },
  {
    title: localized("Client Platforms", "Istemci Platformlari"),
    items: ["Vite", "Electron", "React", "React Native", "Expo", "WebSockets", "QR flows"],
  },
  {
    title: localized("Operations & Delivery", "Operasyon ve Teslim"),
    items: ["Docker", "Nginx", "Route planning", "API design", "Inventory flows", "Realtime UX"],
  },
];

export const featuredProjects: Project[] = [
  {
    slug: "nexusroute",
    title: "NexusRoute",
    year: "2026",
    featured: true,
    privacyMode: "public",
    tag: localized("Cargo route planning platform", "Kargo rota planlama platformu"),
    summary: localized(
      "A delivery route planning product that normalizes messy address files, preserves depot logic, computes practical routes, and emits operator-ready maps and artifacts.",
      "Dagitim merkezli adres dosyalarini normalize eden, merkez mantigini koruyan, pratik rotalar hesaplayan ve operator kullanimi icin harita ile ciktilar ureteren bir teslimat rota platformu."
    ),
    impact: localized(
      "Turns spreadsheet-style logistics input into a repeatable planning workflow with provider fallback, vehicle guidance, Google navigation links, and AI-assisted constraint extraction.",
      "Tablo benzeri lojistik girdisini provider fallback, arac rehberligi, Google navigasyon linkleri ve yapay zeka destekli constraint cikarma ile tekrar edilebilir bir planlama akisina ceviriyor."
    ),
    role: localized("Product design, routing architecture, backend integration", "Urun tasarimi, routing mimarisi, backend entegrasyonu"),
    status: localized("Live on ibkocak.me", "ibkocak.me uzerinde canli"),
    stack: [
      "Python",
      "Streamlit",
      "FastAPI",
      "OR-Tools",
      "OSMnx",
      "NetworkX",
      "Folium",
      "Google Maps APIs",
      "Gemini",
      "Pytest",
    ],
    links: [
      {
        label: localized("Live deployment", "Canli deployment"),
        href: "https://ibkocak.me",
        external: true,
        style: "primary",
      },
      {
        label: localized("GitHub repository", "GitHub deposu"),
        href: "https://github.com/phinn12/NexusRoute",
        external: true,
        style: "secondary",
      },
    ],
    metrics: [
      metric("3 routing modes", "3 routing modu", "Provider strategy", "Provider stratejisi"),
      metric("Multi-depot", "Cok merkezli", "Operational scope", "Operasyon kapsami"),
      metric("HTML + JSON artifacts", "HTML + JSON ciktilar", "Output layer", "Cikti katmani"),
      metric("AI-assisted notes", "AI destekli notlar", "Copilot support", "Copilot destegi"),
    ],
    gallery: [
      {
        type: "image",
        src: "./assets/nexusroute/nexusroute-route-map-clean.png",
        alt: localized("NexusRoute overview route artifact", "NexusRoute genel rota artifact'i"),
        caption: localized(
          "A real generated overview artifact showing clustered stops, center grouping, and route geometry after the optimization pass.",
          "Optimizasyon gecisinden sonra clustered duraklari, merkez gruplanmasini ve rota geometrisini gosteren gercek bir overview artifact'i."
        ),
        sourceNote: "Captured from a generated local route artifact on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/nexusroute/nexusroute-vehicle-map-clean.png",
        alt: localized("NexusRoute vehicle route map", "NexusRoute arac rota haritasi"),
        caption: localized(
          "Vehicle-level HTML map artifact used for dispatch review, route checks, and per-vehicle coordination.",
          "Dispatch incelemesi, rota kontrolu ve arac bazli koordinasyon icin kullanilan arac seviyesinde HTML harita artifact'i."
        ),
        sourceNote: "Captured from a generated local vehicle map artifact on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/nexusroute/nexusroute-live-site.png",
        alt: localized("Live NexusRoute deployment screenshot", "Canli NexusRoute deployment ekran goruntusu"),
        caption: localized(
          "Current live deployment at ibkocak.me showing the upload and operations entry surface.",
          "ibkocak.me uzerindeki guncel canli deployment'in yukleme ve operasyon giris yuzeyi."
        ),
        sourceNote: "Captured from the live deployment on 2026-04-09.",
      },
      {
        type: "diagram",
        src: "./assets/nexusroute/nexusroute-system.svg",
        alt: localized("NexusRoute system diagram", "NexusRoute sistem diyagrami"),
        caption: localized(
          "Repo-backed system view: Streamlit UI, FastAPI job layer, provider adapters, and artifact generation.",
          "Repo temelli sistem gorunumu: Streamlit arayuzu, FastAPI job katmani, provider adapterlari ve artifact uretimi."
        ),
        sourceNote: "Generated from repository structure and README verified on 2026-04-09.",
      },
      {
        type: "diagram",
        src: "./assets/nexusroute/nexusroute-flow.svg",
        alt: localized("NexusRoute workflow diagram", "NexusRoute is akis diyagrami"),
        caption: localized(
          "Operational flow from uploaded address files to route maps, metrics, and vehicle-level outputs.",
          "Yuklenen adres dosyalarindan rota haritalari, metrikler ve arac bazli ciktilara giden operasyonel akis."
        ),
        sourceNote: "Generated from README workflow and live deployment behavior.",
      },
      {
        type: "diagram",
        src: "./assets/nexusroute/nexusroute-artifacts.svg",
        alt: localized("NexusRoute artifact layout", "NexusRoute artifact duzeni"),
        caption: localized(
          "Artifacts produced per routing job: normalized data, route plan, metrics, and vehicle maps.",
          "Her rota isi icin uretilen ciktilar: normalize veri, route plan, metrikler ve arac haritalari."
        ),
        sourceNote: "Generated from README artifact contract.",
      },
    ],
    features: [
      {
        title: localized("Normalization-first input handling", "Normalization-first veri girisi"),
        description: localized(
          "Uploads accept multiple file types and collapse them into a consistent routing schema before optimization starts.",
          "Yuklemeler farkli dosya tiplerini kabul ediyor ve optimizasyondan once bunlari tutarli bir routing semasina indiriyor."
        ),
      },
      {
        title: localized("Provider fallback strategy", "Provider fallback stratejisi"),
        description: localized(
          "Routes can run with local optimization, Google-backed routing, or an automatic fallback path depending on environment and data quality.",
          "Rotalar local optimizasyon, Google destekli routing veya ortama ve veri kalitesine gore otomatik fallback ile calisabiliyor."
        ),
      },
      {
        title: localized("Operator-ready artifacts", "Operator hazir ciktilar"),
        description: localized(
          "The output is not only a score or matrix. It becomes maps, vehicle breakdowns, metrics, and Google navigation links operators can act on immediately.",
          "Cikti sadece skor veya matrix degil. Harita, arac kirilimi, metrikler ve operatorun hemen kullanabilecegi Google navigasyon linklerine donusuyor."
        ),
      },
      {
        title: localized("Operational copilot layer", "Operasyonel copilot katmani"),
        description: localized(
          "Gemini is used to extract constraints from notes and summarize warnings rather than replace the core solver.",
          "Gemini, solver'in yerine gecmek icin degil, notlardan constraint cikarmak ve uyari ozetlemek icin kullaniliyor."
        ),
      },
    ],
    workflow: [
      {
        title: localized("Upload and normalize", "Yukle ve normalize et"),
        description: localized(
          "Address files arrive in inconsistent formats and are normalized into a common delivery schema.",
          "Adres dosyalari tutarsiz formatlarda geliyor ve ortak bir teslimat semasina normalize ediliyor."
        ),
      },
      {
        title: localized("Preserve centers and size fleet", "Merkezleri koru ve filoyu boyutlandir"),
        description: localized(
          "Stops stay center-aware while the system estimates minimum vehicle count and capacity guidance.",
          "Duraklar merkez bilincini korurken sistem minimum arac sayisi ve kapasite rehberligi hesapliyor."
        ),
      },
      {
        title: localized("Select routing provider", "Routing provider sec"),
        description: localized(
          "The operator chooses local, Google, or auto depending on cost, availability, and precision needs.",
          "Operator maliyet, erisilebilirlik ve hassasiyet ihtiyacina gore local, Google veya auto secimini yapiyor."
        ),
      },
      {
        title: localized("Generate artifact set", "Artifact set uret"),
        description: localized(
          "The job emits maps, route plans, metrics, and per-vehicle files that can be reviewed or shared.",
          "Is, haritalar, route planlari, metrikler ve incelenip paylasilabilecek arac bazli dosyalar uretiyor."
        ),
      },
    ],
    architecture: [
      {
        title: localized("Interface layer", "Arayuz katmani"),
        body: localizedList(
          [
            "The live deployment is a Streamlit product UI focused on dispatchers and operational review.",
            "The interface exposes upload, routing mode selection, center-aware vehicle setup, and artifact inspection.",
          ],
          [
            "Canli deployment dispatcher ve operasyonel incelemeye odakli bir Streamlit urun arayuzu.",
            "Arayuz yukleme, routing modu secimi, merkez bazli arac kurulumu ve artifact incelemesini aciyor.",
          ]
        ),
      },
      {
        title: localized("Backend core", "Backend cekirdegi"),
        body: localizedList(
          [
            "FastAPI exposes job-oriented endpoints while the routing logic stays reusable behind a provider abstraction.",
            "The codebase includes setup scripts, health checks, systemd units, and Nginx examples, which signals deployment intent rather than a one-off script.",
          ],
          [
            "FastAPI job odakli endpoint'ler acarken routing mantigi provider soyutlamasi arkasinda tekrar kullanilabilir kaliyor.",
            "Kod tabani setup scriptleri, health check'ler, systemd unit'leri ve Nginx ornekleri iceriyor; bu da tek seferlik script yerine deployment niyeti oldugunu gosteriyor.",
          ]
        ),
      },
      {
        title: localized("Optimization and artifact output", "Optimizasyon ve artifact ciktilari"),
        body: localizedList(
          [
            "Local routing uses graph generation, cached distance logic, and OR-Tools-driven solving.",
            "The result is serialized into JSON and HTML outputs that bridge engineering logic with field operations.",
          ],
          [
            "Local routing, graph uretimi, cache'lenen mesafe mantigi ve OR-Tools tabanli cozum kullaniyor.",
            "Sonuc, muhendislik mantigini saha operasyonlarina baglayan JSON ve HTML ciktilarina serilestiriliyor.",
          ]
        ),
      },
    ],
    evidence: localizedList(
      [
        "README explicitly positions ibkocak.me as the primary deployment.",
        "The repo contains FastAPI endpoints, provider modules, tests, and Linux deployment assets.",
        "Artifact outputs include route plans, metrics, and vehicle-level HTML maps.",
      ],
      [
        "README, ibkocak.me adresini ana deployment olarak acikca konumluyor.",
        "Repo icinde FastAPI endpoint'leri, provider modulleri, testler ve Linux deployment varliklari bulunuyor.",
        "Artifact ciktilari route plan, metrikler ve arac bazli HTML haritalari iceriyor.",
      ]
    ),
  },
  {
    slug: "stokchu",
    title: "Stokchu",
    year: "2026",
    featured: true,
    privacyMode: "private-anonymized",
    tag: localized("Cross-platform inventory operations system", "Cok platformlu stok operasyon sistemi"),
    summary: localized(
      "A private inventory and sales system that links mobile scanning devices, a desktop operations console, and a Spring-based backend through QR enrollment and warehouse-aware flows.",
      "Mobil tarama cihazlari, desktop operasyon paneli ve Spring tabanli backend'i QR enrollment ve depo bilincli akislarla baglayan private bir stok ve satis sistemi."
    ),
    impact: localized(
      "The core idea is operational continuity: a device is paired from desktop, inventory moves through barcode flows on mobile, and transactions propagate into reporting, customers, and receipts.",
      "Temel fikir operasyonel sureklilik: cihaz desktop'tan eslenir, mobilde barkod akislariyla stok hareket eder ve islemler raporlama, musteri ve receipt sureclerine tasinir."
    ),
    role: localized("Product architecture, mobile flows, desktop UX, backend domain modeling", "Urun mimarisi, mobil akislar, desktop UX, backend domain modelleme"),
    status: localized("Private project, customer brand hidden", "Private proje, musteri markasi gizlendi"),
    stack: [
      "Electron",
      "React",
      "TypeScript",
      "Expo",
      "React Native",
      "Zustand",
      "Spring Boot",
      "PostgreSQL",
      "WebSocket",
      "MapStruct",
      "OpenHTMLtoPDF",
    ],
    links: [
      {
        label: localized("Discuss the project", "Projeyi konusalim"),
        href: "mailto:phinn121@gmail.com?subject=Stokchu%20case%20study",
        external: true,
        style: "primary",
      },
    ],
    metrics: [
      metric("3 clients", "3 istemci", "Desktop, mobile, backend", "Desktop, mobil, backend"),
      metric("QR enrollment", "QR enrollment", "Device pairing", "Cihaz eslestirme"),
      metric("Warehouse-aware", "Depo bilincli", "Inventory model", "Envanter modeli"),
      metric("Receipt + mail", "Receipt + mail", "Transaction output", "Islem ciktilari"),
    ],
    gallery: [
      {
        type: "video",
        src: "./assets/stokchu/stokchu-dashboard.mp4",
        poster: "./assets/stokchu/stokchu-dashboard-poster.png",
        mimeType: "video/mp4",
        alt: localized("Anonymized Stokchu dashboard preview", "Anonimlestirilmis Stokchu dashboard onizlemesi"),
        caption: localized(
          "Runtime dashboard capture from the desktop product. Customer branding is intentionally masked inside the portfolio presentation.",
          "Desktop urunden alinmis canli dashboard goruntusu. Musteri markasi portfoy sunumunda bilincli olarak maskelendi."
        ),
        sourceNote: "Captured from local product video supplied in the workspace.",
        masked: true,
      },
      {
        type: "diagram",
        src: "./assets/stokchu/stokchu-mobile-surface.svg",
        alt: localized("Stokchu mobile screen board", "Stokchu mobil ekran panosu"),
        caption: localized(
          "Verified mobile surface board covering enrollment, inventory, checkout, and transaction history flows derived from the local Expo source.",
          "Yerel Expo kaynagindan dogrulanan enrollment, envanter, checkout ve islem gecmisi akislarini gosteren mobil yuzey panosu."
        ),
        sourceNote: "Generated from verified local mobile screen implementations because no reusable mobile runtime capture existed in the repository.",
      },
      {
        type: "diagram",
        src: "./assets/stokchu/stokchu-flow.svg",
        alt: localized("Stokchu workflow diagram", "Stokchu is akis diyagrami"),
        caption: localized(
          "How QR pairing, barcode flows, warehouse data, and receipts connect across the product.",
          "QR eslestirme, barkod akisleri, depo verisi ve receipt sureclerinin urun boyunca nasil baglandigi."
        ),
        sourceNote: "Generated from local desktop, mobile, and Spring backend source trees.",
      },
      {
        type: "diagram",
        src: "./assets/stokchu/stokchu-architecture.svg",
        alt: localized("Stokchu architecture diagram", "Stokchu mimari diyagrami"),
        caption: localized(
          "System layout from Electron operations console to Expo mobile client and Spring data services.",
          "Electron operasyon konsolundan Expo mobil istemciye ve Spring veri servislerine giden sistem duzeni."
        ),
        sourceNote: "Generated from local repository structure and verified source modules.",
      },
    ],
    features: [
      {
        title: localized("QR-based device enrollment", "QR tabanli cihaz enrollment"),
        description: localized(
          "A mobile terminal is paired from the desktop product, then authorized into the correct backend and warehouse context.",
          "Mobil terminal desktop urununden eslestirilip dogru backend ve depo baglamina aliniyor."
        ),
      },
      {
        title: localized("Barcode-first mobile workflow", "Barcode-first mobil akis"),
        description: localized(
          "Inventory lookup, cart building, checkout, and product add flows are driven around scanning rather than menu-heavy navigation.",
          "Envanter arama, sepet, checkout ve urun ekleme akislari menu agir gezinti yerine tarama etrafinda sekilleniyor."
        ),
      },
      {
        title: localized("Warehouse and customer domain model", "Depo ve musteri domain modeli"),
        description: localized(
          "The backend models products, warehouses, customers, devices, and transactions as first-class operational entities.",
          "Backend urun, depo, musteri, cihaz ve islemleri birinci sinif operasyonel varliklar olarak modelliyor."
        ),
      },
      {
        title: localized("Transaction receipts and reporting", "Islem receipt'leri ve raporlama"),
        description: localized(
          "Completed sales can feed transaction histories, reporting views, and PDF/email receipt generation.",
          "Tamamlanan satislar islem gecmisi, raporlama gorunumleri ve PDF/email receipt uretimine akiyor."
        ),
      },
    ],
    workflow: [
      {
        title: localized("Create pairing session", "Eslestirme oturumu olustur"),
        description: localized(
          "Desktop generates a QR code and enrollment token for a new device.",
          "Desktop yeni bir cihaz icin QR kodu ve enrollment token uretir."
        ),
      },
      {
        title: localized("Authorize mobile terminal", "Mobil terminali yetkilendir"),
        description: localized(
          "The mobile app scans the QR, resolves backend connection data, and completes warehouse assignment through WebSocket exchange.",
          "Mobil uygulama QR'i okur, backend baglanti bilgisini cozer ve WebSocket degisimi ile depo atamasini tamamlar."
        ),
      },
      {
        title: localized("Operate inventory and sales", "Stok ve satis operasyonunu yurut"),
        description: localized(
          "Products are located, adjusted, and sold through barcode-driven screens with customer-aware checkout.",
          "Urunler barkod tabanli ekranlar uzerinden bulunur, ayarlanir ve musteri bilincli checkout ile satilir."
        ),
      },
      {
        title: localized("Persist and report", "Kalici hale getir ve raporla"),
        description: localized(
          "Transactions flow into backend persistence, reporting screens, and optional receipt delivery.",
          "Islemler backend kaliciligina, raporlama ekranlarina ve opsiyonel receipt gonderimine akar."
        ),
      },
    ],
    architecture: [
      {
        title: localized("Desktop operations console", "Desktop operasyon konsolu"),
        body: localizedList(
          [
            "The Electron app exposes reports, warehouses, customers, and device enrollment as an operations dashboard.",
            "This is the coordination point where the desktop side hands a mobile terminal its first trusted session.",
          ],
          [
            "Electron uygulamasi raporlar, depolar, musteriler ve cihaz enrollment'i operasyon dashboard'u olarak sunuyor.",
            "Desktop tarafi mobil terminale ilk guvenilir oturumunu burada teslim ediyor.",
          ]
        ),
      },
      {
        title: localized("Mobile terminal", "Mobil terminal"),
        body: localizedList(
          [
            "The Expo client focuses on inventory, cart, transactions, product add, and enrollment flows with local state plus backend sync.",
            "Navigation and store logic are optimized for handheld use, not for desktop-style multi-panel complexity.",
          ],
          [
            "Expo istemcisi envanter, sepet, islemler, urun ekleme ve enrollment akislarina yerel state ve backend senkronu ile odaklaniyor.",
            "Gezinme ve store mantigi desktop tipi cok panelli karmasiklik yerine elde kullanim icin optimize edildi.",
          ]
        ),
      },
      {
        title: localized("Spring domain backend", "Spring domain backend"),
        body: localizedList(
          [
            "The backend models products, devices, warehouses, and transactions with validation, security, WebSocket messaging, PDF rendering, and email services.",
            "A separate mock Node backend exists for local development, but the real product backbone is the Spring service.",
          ],
          [
            "Backend urunleri, cihazlari, depolari ve islemleri validation, security, WebSocket mesajlasma, PDF render ve email servisleriyle modelliyor.",
            "Yerel gelistirme icin ayri bir mock Node backend var, ancak gercek urun omurgasi Spring servisi.",
          ]
        ),
      },
    ],
    evidence: localizedList(
      [
        "The local source trees show desktop, mobile, and backend packages with distinct responsibilities.",
        "Mobile screens include inventory, cart, transactions, product add, and enrollment flows.",
        "Spring controllers cover products, transactions, warehouses, customers, devices, and enrollment.",
      ],
      [
        "Yerel kaynak agaclari ayri sorumluluklara sahip desktop, mobile ve backend paketleri gosteriyor.",
        "Mobil ekranlar envanter, sepet, islemler, urun ekleme ve enrollment akislarini iceriyor.",
        "Spring controller'lari urun, islem, depo, musteri, cihaz ve enrollment alanlarini kapsiyor.",
      ]
    ),
  },
  {
    slug: "ft-transcendence",
    title: "ft_transcendence",
    year: "2026",
    featured: true,
    privacyMode: "public",
    tag: localized("Realtime Pong platform", "Gercek zamanli Pong platformu"),
    summary: localized(
      "A Docker-first full-stack Pong platform with local and multiplayer modes, chat, social features, tournament flows, and auth built around a Fastify + WebSocket backend.",
      "Fastify + WebSocket backend etrafinda kurulu local ve multiplayer modlar, chat, sosyal ozellikler, turnuva akislari ve auth iceren Docker-first full-stack Pong platformu."
    ),
    impact: localized(
      "The project goes beyond a game screen. It combines account flows, social graph behavior, tournament state, realtime sessions, and browser-side game rendering into one product surface.",
      "Proje tek bir oyun ekraninin otesine geciyor. Hesap akislarini, sosyal graf davranisini, turnuva durumunu, gercek zamanli oturumlari ve tarayici icinde oyun render'ini ayni urun yuzeyinde birlestiriyor."
    ),
    role: localized("Full-stack game platform engineering", "Full-stack oyun platformu muhendisligi"),
    status: localized(
      "Guest runtime captures and disposable profile capture verified locally",
      "Guest runtime capture'lari ve disposable profile goruntusu yerelde dogrulandi"
    ),
    stack: [
      "TypeScript",
      "Fastify",
      "SQLite",
      "WebSocket",
      "Vite",
      "Docker Compose",
      "JWT",
      "OAuth",
      "2FA",
    ],
    links: [
      {
        label: localized("GitHub repository", "GitHub deposu"),
        href: "https://github.com/phinn12/ft_transcendence",
        external: true,
        style: "primary",
      },
    ],
    metrics: [
      metric("4 gameplay surfaces", "4 oyun yuzeyi", "Single, classic, 2v2, tournament", "Single, classic, 2v2, tournament"),
      metric("Auth + 2FA + OAuth", "Auth + 2FA + OAuth", "Account system", "Hesap sistemi"),
      metric("Social + chat", "Sosyal + chat", "Product layer", "Urun katmani"),
      metric("Docker-first", "Docker-first", "Runtime model", "Calisma modeli"),
    ],
    gallery: [
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-login.png",
        alt: localized("ft_transcendence login screen", "ft_transcendence login ekrani"),
        caption: localized(
          "Login view captured from the local project workspace.",
          "Yerel proje calisma alanindan alinmis login goruntusu."
        ),
        sourceNote: "Existing verified local screenshot from workspace root.",
      },
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-guest-home.png",
        alt: localized("ft_transcendence guest home", "ft_transcendence guest home ekrani"),
        caption: localized(
          "Guest home state captured from the running stack, showing the unauthenticated gameplay entry points.",
          "Calisan stack'ten alinmis guest home durumu; auth'suz gameplay giris noktalarini gosteriyor."
        ),
        sourceNote: "Captured from the running local Docker stack on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-single-player.png",
        alt: localized("ft_transcendence single player game", "ft_transcendence single player oyunu"),
        caption: localized(
          "Single-player runtime capture showing the browser-rendered Pong surface and scoreboard shell.",
          "Tarayicida render edilen Pong sahasi ve skor kabugunu gosteren single-player runtime capture."
        ),
        sourceNote: "Captured from the running local Docker stack on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-tournament-queue.png",
        alt: localized("ft_transcendence tournament guest queue", "ft_transcendence turnuva guest kuyrugu"),
        caption: localized(
          "Guest tournament queue captured from the live local run, including bracket onboarding and queue state.",
          "Canli yerel calismadan alinmis guest tournament queue goruntusu; bracket onboarding ve kuyruk durumunu iceriyor."
        ),
        sourceNote: "Captured from the running local Docker stack on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-profile.png",
        alt: localized("ft_transcendence profile page", "ft_transcendence profil sayfasi"),
        caption: localized(
          "Profile page captured after creating a disposable local account to verify the authenticated product surface.",
          "Kimlik dogrulanmis urun yuzeyini dogrulamak icin disposable yerel hesap olusturulduktan sonra alinmis profil sayfasi."
        ),
        sourceNote: "Captured from the running local Docker stack on 2026-04-09 after disposable signup.",
      },
      {
        type: "diagram",
        src: "./assets/transcendence/transcendence-system.svg",
        alt: localized("ft_transcendence system diagram", "ft_transcendence sistem diyagrami"),
        caption: localized(
          "Product map across Fastify services, SQLite persistence, realtime routes, and browser-side page classes.",
          "Fastify servisleri, SQLite kaliciligi, gercek zamanli route'lar ve tarayici tarafli page siniflari arasindaki urun haritasi."
        ),
        sourceNote: "Generated from README and verified source structure.",
      },
    ],
    features: [
      {
        title: localized("Multiple game modes", "Coklu oyun modlari"),
        description: localized(
          "Single-player, local 1v1, classic multiplayer, 2v2, and tournament flows coexist inside one interface model.",
          "Single-player, local 1v1, classic multiplayer, 2v2 ve turnuva akislarinin tamami tek bir arayuz modeli icinde birlikte calisiyor."
        ),
      },
      {
        title: localized("Account and security layer", "Hesap ve guvenlik katmani"),
        description: localized(
          "JWT cookies, Google OAuth hooks, password flows, and 2FA routes push the project beyond a demo game.",
          "JWT cookie'leri, Google OAuth akislari, sifre surecleri ve 2FA route'lari projeyi demo oyunun otesine tasiyor."
        ),
      },
      {
        title: localized("Social product features", "Sosyal urun ozellikleri"),
        description: localized(
          "Friends, blocked users, user search, chat rooms, match history, and tournament history are treated as first-class product surfaces.",
          "Arkadaslar, engellenen kullanicilar, kullanici arama, chat odalari, mac gecmisi ve turnuva gecmisi birinci sinif urun yuzeyleri olarak ele aliniyor."
        ),
      },
      {
        title: localized("Realtime state handling", "Gercek zamanli durum yonetimi"),
        description: localized(
          "WebSocket-backed game and tournament state is handled alongside standard REST account and data routes.",
          "WebSocket destekli oyun ve turnuva durumu, klasik REST hesap ve veri route'lariyla birlikte yonetiliyor."
        ),
      },
    ],
    workflow: [
      {
        title: localized("Bootstrap through Docker", "Docker ile bootstrap et"),
        description: localized(
          "The stack is designed to build and run through Docker Compose with a combined startup script.",
          "Stack, Docker Compose ve birlesik baslangic script'i ile build edilip calismak uzere tasarlanmis."
        ),
      },
      {
        title: localized("Authenticate or join as guest", "Kimlik dogrula ya da guest olarak gir"),
        description: localized(
          "Some paths require full auth while local and guest-oriented gameplay surfaces remain easier to enter.",
          "Bazi akislar tam auth isterken local ve guest odakli gameplay yuzeyleri daha kolay girilebilir kaliyor."
        ),
      },
      {
        title: localized("Move into realtime sessions", "Gercek zamanli oturumlara gec"),
        description: localized(
          "Game rooms and tournament flows open WebSocket channels that drive browser-side rendering and state transitions.",
          "Oyun odalari ve turnuva akislarinda tarayici tarafli render ve durum gecislerini suren WebSocket kanallari aciliyor."
        ),
      },
      {
        title: localized("Persist player history", "Oyuncu gecmisini kalici hale getir"),
        description: localized(
          "Match results, friendships, tournament history, and profile stats are stored into SQLite-backed product state.",
          "Mac sonuclari, arkadasliklar, turnuva gecmisi ve profil istatistikleri SQLite tabanli urun durumuna yaziliyor."
        ),
      },
    ],
    architecture: [
      {
        title: localized("Backend service layer", "Backend servis katmani"),
        body: localizedList(
          [
            "Fastify handles auth, user, chat, game, and admin routes while also registering WebSocket endpoints.",
            "SQLite keeps the product state local and portable for a 42-style team project workflow.",
          ],
          [
            "Fastify auth, user, chat, game ve admin route'larini yonetirken WebSocket endpoint'lerini de kaydediyor.",
            "SQLite urun durumunu 42 tarzi takim projesi akisi icin yerel ve tasinabilir tutuyor.",
          ]
        ),
      },
      {
        title: localized("Frontend page model", "Frontend sayfa modeli"),
        body: localizedList(
          [
            "The frontend is a TypeScript SPA without React. Page classes render DOM directly and coordinate navigation through global state.",
            "That approach keeps the project close to systems-style explicit control rather than framework-heavy abstraction.",
          ],
          [
            "Frontend React kullanmayan bir TypeScript SPA. Page siniflari DOM'u dogrudan render ediyor ve gezinmeyi global state ile koordine ediyor.",
            "Bu yaklasim projeyi framework agir soyutlamalar yerine sistem programlamaya daha yakin acik kontrol alaninda tutuyor.",
          ]
        ),
      },
      {
        title: localized("Gameplay and product shell", "Gameplay ve urun kabugu"),
        body: localizedList(
          [
            "Local gameplay, multiplayer canvases, profile pages, chat, and tournaments all live under one visual system.",
            "It is effectively a game product platform, not only a game loop implementation.",
          ],
          [
            "Local gameplay, multiplayer canvas'lar, profil sayfalari, chat ve turnuvalar ayni gorsel sistem altinda yasiyor.",
            "Yani yalnizca bir oyun dongusu implementasyonu degil, bir oyun urun platformu.",
          ]
        ),
      },
    ],
    evidence: localizedList(
      [
        "The repository contains dedicated pages for login, signup, profile, friends, blocked users, chat, match history, and tournaments.",
        "Backend routes include auth, user, chat, game, admin, and 2FA surfaces.",
        "The current local database exists but is empty, so richer profile capture requires signup or seeded data.",
      ],
      [
        "Repo login, signup, profil, arkadaslar, engellenenler, chat, mac gecmisi ve turnuvalar icin ayri sayfalar iceriyor.",
        "Backend route'lari auth, user, chat, game, admin ve 2FA yuzeylerini kapsiyor.",
        "Mevcut yerel veritabani var ama bos; bu nedenle daha zengin profil capture icin signup veya seed veri gerekiyor.",
      ]
    ),
  },
];

export const featuredProjectMap: Record<ProjectSlug, Project> = featuredProjects.reduce(
  (acc, project) => {
    acc[project.slug] = project;
    return acc;
  },
  {} as Record<ProjectSlug, Project>
);

export const archiveProjects: ArchiveProject[] = [
  {
    title: "webserv",
    year: "2026",
    stack: ["C++98", "poll()", "CGI", "Sockets"],
    href: "https://github.com/phinn12/webserv",
    summary: localized(
      "An nginx-style HTTP server with manual socket handling, poll-driven concurrency, CGI, uploads, redirects, and config parsing.",
      "Manuel socket yonetimi, poll tabanli eszamanlilik, CGI, upload, redirect ve config parsing iceren nginx benzeri bir HTTP server."
    ),
    terminalLabel: localized("verified run", "dogrulanmis calisma"),
    terminalLines: [
      "$ make",
      "$ ./webserv config.conf",
      "listen 127.0.0.1:4444",
      "$ curl http://127.0.0.1:4444/",
      "<html>sample page served</html>",
    ],
  },
  {
    title: "minishell",
    year: "2026",
    stack: ["C", "Readline", "Pipes", "Redirections"],
    href: "https://github.com/phinn12/minishell",
    summary: localized(
      "A shell implementation with parsing, environment handling, pipelines, redirections, and builtin execution.",
      "Parsing, environment yonetimi, pipe, redirection ve builtin execution iceren bir shell implementasyonu."
    ),
    terminalLabel: localized("current state", "mevcut durum"),
    terminalLines: [
      "readline()",
      "  -> parser",
      "  -> redirects",
      "  -> executor",
      "  -> builtins / execve",
    ],
  },
  {
    title: "SO_LONG",
    year: "2026",
    stack: ["C", "MiniLibX", "Flood fill", "Tile maps"],
    href: "https://github.com/phinn12/SO_LONG",
    summary: localized(
      "A small 2D game with map validation, reachability checks, collectible rules, and custom sprite-based rendering.",
      "Map validation, erisebilirlik kontrolu, collectible kurallari ve custom sprite render iceren kucuk bir 2D oyun."
    ),
    media: {
      src: "./assets/archive/so-long-demo.gif",
      alt: localized("SO_LONG preview", "SO_LONG onizleme"),
    },
    terminalLabel: localized("runtime demo", "calisma demosu"),
    terminalLines: [
      "./so_long maps/map.ber",
      "W A S D -> move",
      "collect all C",
      "reach E to finish",
    ],
  },
  {
    title: "push_swap",
    year: "2026",
    stack: ["C", "Sorting", "Median partition", "Stack ops"],
    href: "https://github.com/phinn12/push_swap",
    summary: localized(
      "A constrained sorting engine that emits only allowed stack operations while partitioning around medians for larger inputs.",
      "Buyuk girdilerde median etrafinda partition yapan ve yalniz izinli stack operasyonlarini ureten kisitli bir sorting motoru."
    ),
    terminalLabel: localized("example output", "ornek cikti"),
    terminalLines: [
      "$ ./push_swap 2 1 3",
      "sa",
      "$ ./push_swap \"3 2 5 1 4\"",
      "pb",
      "ra",
    ],
  },
  {
    title: "Libft",
    year: "2026",
    stack: ["C", "Static library", "String utils", "Memory utils"],
    href: "https://github.com/phinn12/Libft",
    summary: localized(
      "A custom standard-library subset that became the base dependency for later systems projects.",
      "Daha sonraki sistem projeleri icin temel bagimlilik haline gelen custom bir standart kutuphane alt kumesi."
    ),
    terminalLabel: localized("library surface", "kutuphane yuzeyi"),
    terminalLines: [
      "ft_memcpy",
      "ft_split",
      "ft_strjoin",
      "ft_itoa",
      "libft.a",
    ],
  },
  {
    title: "get_next_line",
    year: "2026",
    stack: ["C", "Static buffers", "File descriptors"],
    href: "https://github.com/phinn12/get_next_line",
    summary: localized(
      "A line-by-line reader that preserves unread remainder across calls and supports multi-FD bonus behavior.",
      "Cagrilar arasinda okunmayan parcayi koruyan ve bonus tarafinda coklu FD davranisi destekleyen satir satir okuyucu."
    ),
    terminalLabel: localized("usage pattern", "kullanim deseni"),
    terminalLines: [
      "while ((line = get_next_line(fd)) != NULL) {",
      "  printf(\"%s\", line);",
      "  free(line);",
      "}",
    ],
  },
  {
    title: "ft_printf",
    year: "2026",
    stack: ["C", "Variadic args", "Formatting"],
    href: "https://github.com/phinn12/ft_printf",
    summary: localized(
      "A custom printf implementation covering the mandatory conversion set and packaged as a static library.",
      "Zorunlu conversion set'ini kapsayan ve static library olarak paketlenmis custom printf implementasyonu."
    ),
    terminalLabel: localized("supported conversions", "desteklenen donusumler"),
    terminalLines: [
      "%c %s %p",
      "%d %i %u",
      "%x %X %%",
      "libftprintf.a",
    ],
  },
];
