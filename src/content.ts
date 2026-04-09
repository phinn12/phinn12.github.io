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
  location: localized("Istanbul, Turkey", "İstanbul, Türkiye"),
  email: "phinn121@gmail.com",
  github: "https://github.com/phinn12",
  linkedin: "https://www.linkedin.com/in/ibrahim-kocak42/",
  cv: "./assets/cv/ibrahim-kocak-cv.pdf",
  cvView: "https://drive.google.com/file/d/1S4IJ6zHeleoyVqF5hwlywm87TFxSYmUy/view?usp=sharing",
  socialCard: "./assets/brand/portfolio-social-card.png",
};

export const homeCopy = {
  nav: {
    work: localized("Featured Work", "Öne Çıkan İşler"),
    archive: localized("Archive", "Arşiv"),
    cv: localized("CV", "Özgeçmiş"),
    contact: localized("Contact", "İletişim"),
  },
  heroEyebrow: localized("Systems, routing, realtime products", "Sistemler, rota optimizasyonu, gerçek zamanlı ürünler"),
  heroTitle: localized(
    "I design practical software from low-level systems up to operational products.",
    "Düşük seviye sistemlerden operasyonel ürünlere kadar pratik yazılımlar tasarlıyorum."
  ),
  heroSummary: localized(
    "Software Development Engineer candidate at 42 Istanbul with hands-on experience in backend systems, low-level programming, route optimization, and practical product delivery.",
    "42 İstanbul'da eğitim alan, backend sistemleri, düşük seviye programlama, rota optimizasyonu ve pratik ürün geliştirme alanlarında çalışan bir Software Development Engineer adayıyım."
  ),
  heroCtaPrimary: localized("View Featured Work", "Öne Çıkan Projeleri İncele"),
  heroCtaSecondary: localized("Download CV", "CV İndir"),
  heroCtaGhost: localized("Jump to Contact", "İletişime Git"),
  aboutTitle: localized("About", "Hakkımda"),
  aboutIntro: localized(
    "I build software where systems knowledge and operational product thinking need to work together. The strongest base in my CV is low-level engineering, but I apply it to products that solve real workflow problems.",
    "CV'mdeki en güçlü eksen, sistem bilgisi ile operasyonel ürün düşüncesinin birlikte çalıştığı alan. Düşük seviye mühendislik temeline sahibim ama bunu gerçek iş akışlarını çözen ürünlere uyguluyorum."
  ),
  aboutBody: localizedList(
    [
      "I completed the 42 Common Core and I am currently progressing through the RNCP phase, building on a strong base in C, C++, system calls, memory management, multithreading, networking, and Unix-based development.",
      "My projects range from system-level work such as web servers, shell implementation, and synchronization problems to backend-driven products like route planning and inventory systems.",
      "I focus on backend engineering, performance-oriented development, and writing software that stays reliable and maintainable under real operational use.",
    ],
    [
      "42 Common Core'u tamamladım ve şu anda RNCP sürecinde ilerliyorum. Temelim C, C++, system call'lar, memory management, multithreading, networking ve Unix tabanlı geliştirme üzerine kurulu.",
      "Projelerim web sunucusu, shell implementasyonu ve senkronizasyon problemleri gibi sistem seviyesindeki işlerden rota planlama ve stok yönetimi gibi backend odaklı ürünlere kadar uzanıyor.",
      "Odak alanım backend mühendisliği, performans odaklı geliştirme ve gerçek operasyon yükü altında güvenilir kalabilen yazılımlar üretmek.",
    ]
  ),
  experienceTitle: localized("Experience", "Deneyim"),
  skillsTitle: localized("42 / Skills", "42 / Yetkinlikler"),
  featuredTitle: localized("Featured Work", "Öne Çıkan İşler"),
  archiveTitle: localized("42 Systems Archive", "42 Sistem Arşivi"),
  archiveIntro: localized(
    "Foundational projects where I built the low-level habits behind the newer product work.",
    "Yeni ürün işlerinin arkasındaki düşük seviye alışkanlıkları kurduğum temel projeler."
  ),
  cvTitle: localized("CV Snapshot", "CV Özeti"),
  cvBody: localized(
    "The CV and this portfolio now tell the same story: backend and low-level systems foundations, practical product delivery, and a clear interest in reliable software design.",
    "CV ve bu portföy artık aynı çizgiyi anlatıyor: backend ve düşük seviye sistem temeli, pratik ürün teslimi ve güvenilir yazılım tasarımına net bir ilgi."
  ),
  contactTitle: localized("Contact", "İletişim"),
  contactBody: localized(
    "I am interested in backend, systems, platform, and product engineering work where implementation quality matters.",
    "İmplementasyon kalitesinin belirleyici olduğu backend, sistem, platform ve ürün mühendisliği işleriyle ilgileniyorum."
  ),
  footer: localized(
    "Built as a static GitHub Pages portfolio with typed content and normalized local media assets.",
    "Typed içerik katmanı ve normalize edilmiş yerel medya varlıkları ile GitHub Pages için statik olarak oluşturuldu."
  ),
};

export const summaryMetrics = [
  metric("3 case studies", "3 vaka analizi", "Featured projects", "Öne çıkan proje"),
  metric("Common Core complete", "Common Core tamamlandı", "42 status", "42 durumu"),
  metric("RNCP in progress", "RNCP devam ediyor", "Current phase", "Mevcut faz"),
  metric("Desktop + Mobile + Backend", "Desktop + Mobile + Backend", "Product delivery", "Ürün teslimi"),
];

export const experienceItems: ExperienceItem[] = [
  {
    period: "2021 - 2023",
    company: "Resanay Accessory / Trendyol Marketplace",
    role: localized("Social Media & Marketplace Applications Manager", "Sosyal Medya ve Pazaryeri Uygulamaları Yöneticisi"),
    bullets: localizedList(
      [
        "Managed product listings, customer communication, and campaign performance.",
        "Worked inside live marketplace constraints rather than only technical abstractions.",
      ],
      [
        "Ürün listeleme, müşteri iletişimleri ve kampanya performanslarını yönettim.",
        "Sadece teknik soyutlamalarla değil, canlı pazaryeri kısıtlarıyla çalıştım.",
      ]
    ),
  },
  {
    period: "2019 - 2021",
    company: "Noyipa LTD. STI.",
    role: localized("Online Sales Manager", "Online Satış Yöneticisi"),
    bullets: localizedList(
      [
        "Oversaw online sales operations, customer coordination, and logistics handling.",
        "Built the operational perspective that later fed directly into routing and inventory products.",
      ],
      [
        "Online satış operasyonları, müşteri koordinasyonu ve lojistik süreçlerini yönettim.",
        "Daha sonra rota ve stok ürünlerine taşınan operasyonel bakış açısını bu dönemde kazandım.",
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
    title: localized("Product Engineering", "Ürün Mühendisliği"),
    items: ["TypeScript", "Python", "Java", "Fastify", "Spring Boot", "SQLite", "PostgreSQL"],
  },
  {
    title: localized("Client Platforms", "İstemci Platformları"),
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
      "Dağıtım merkezli adres dosyalarını normalize eden, merkez mantığını koruyan, pratik rotalar hesaplayan ve operatör kullanımı için harita ile çıktılar üreten bir teslimat rota platformu."
    ),
    impact: localized(
      "Turns spreadsheet-style logistics input into a repeatable planning workflow with provider fallback, vehicle guidance, Google navigation links, and AI-assisted constraint extraction.",
      "Tablo benzeri lojistik girdisini provider fallback, araç rehberliği, Google navigasyon linkleri ve yapay zeka destekli constraint çıkarma ile tekrar edilebilir bir planlama akışına çeviriyor."
    ),
    role: localized("Product design, routing architecture, backend integration", "Ürün tasarımı, routing mimarisi, backend entegrasyonu"),
    status: localized("Live on ibkocak.me", "ibkocak.me üzerinde canlı"),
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
        label: localized("Live deployment", "Canlı deployment"),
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
      metric("Multi-depot", "Çok merkezli", "Operational scope", "Operasyon kapsamı"),
      metric("HTML + JSON artifacts", "HTML + JSON çıktılar", "Output layer", "Çıktı katmanı"),
      metric("AI-assisted notes", "AI destekli notlar", "Copilot support", "Copilot desteği"),
    ],
    gallery: [
      {
        type: "image",
        src: "./assets/nexusroute/nexusroute-route-map-clean.png",
        alt: localized("NexusRoute overview route artifact", "NexusRoute genel rota artifact'i"),
        caption: localized(
          "A real generated overview artifact showing clustered stops, center grouping, and route geometry after the optimization pass.",
          "Optimizasyon geçişinden sonra clustered durakları, merkez gruplanmasını ve rota geometrisini gösteren gerçek bir overview artifact'i."
        ),
        sourceNote: "Captured from a generated local route artifact on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/nexusroute/nexusroute-vehicle-map-clean.png",
        alt: localized("NexusRoute vehicle route map", "NexusRoute araç rota haritası"),
        caption: localized(
          "Vehicle-level HTML map artifact used for dispatch review, route checks, and per-vehicle coordination.",
          "Dispatch incelemesi, rota kontrolü ve araç bazlı koordinasyon için kullanılan araç seviyesinde HTML harita artifact'i."
        ),
        sourceNote: "Captured from a generated local vehicle map artifact on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/nexusroute/nexusroute-live-site.png",
        alt: localized("Live NexusRoute deployment screenshot", "Canlı NexusRoute deployment ekran görüntüsü"),
        caption: localized(
          "Current live deployment at ibkocak.me showing the upload and operations entry surface.",
          "ibkocak.me üzerindeki güncel canlı deployment'in yükleme ve operasyon giriş yüzeyi."
        ),
        sourceNote: "Captured from the live deployment on 2026-04-09.",
      },
      {
        type: "diagram",
        src: "./assets/nexusroute/nexusroute-system.svg",
        alt: localized("NexusRoute system diagram", "NexusRoute sistem diyagramı"),
        caption: localized(
          "Repo-backed system view: Streamlit UI, FastAPI job layer, provider adapters, and artifact generation.",
          "Repo temelli sistem görünümü: Streamlit arayüzü, FastAPI job katmanı, provider adapter'ları ve artifact üretimi."
        ),
        sourceNote: "Generated from repository structure and README verified on 2026-04-09.",
      },
      {
        type: "diagram",
        src: "./assets/nexusroute/nexusroute-flow.svg",
        alt: localized("NexusRoute workflow diagram", "NexusRoute iş akışı diyagramı"),
        caption: localized(
          "Operational flow from uploaded address files to route maps, metrics, and vehicle-level outputs.",
          "Yüklenen adres dosyalarından rota haritaları, metrikler ve araç bazlı çıktılara giden operasyonel akış."
        ),
        sourceNote: "Generated from README workflow and live deployment behavior.",
      },
      {
        type: "diagram",
        src: "./assets/nexusroute/nexusroute-artifacts.svg",
        alt: localized("NexusRoute artifact layout", "NexusRoute artifact düzeni"),
        caption: localized(
          "Artifacts produced per routing job: normalized data, route plan, metrics, and vehicle maps.",
          "Her rota işi için üretilen çıktılar: normalize veri, route plan, metrikler ve araç haritaları."
        ),
        sourceNote: "Generated from README artifact contract.",
      },
    ],
    features: [
      {
        title: localized("Normalization-first input handling", "Normalization-first veri girişi"),
        description: localized(
          "Uploads accept multiple file types and collapse them into a consistent routing schema before optimization starts.",
          "Yüklemeler farklı dosya tiplerini kabul ediyor ve optimizasyondan önce bunları tutarlı bir routing şemasına indiriyor."
        ),
      },
      {
        title: localized("Provider fallback strategy", "Provider fallback stratejisi"),
        description: localized(
          "Routes can run with local optimization, Google-backed routing, or an automatic fallback path depending on environment and data quality.",
          "Rotalar local optimizasyon, Google destekli routing veya ortama ve veri kalitesine göre otomatik fallback ile çalışabiliyor."
        ),
      },
      {
        title: localized("Operator-ready artifacts", "Operatör hazır çıktılar"),
        description: localized(
          "The output is not only a score or matrix. It becomes maps, vehicle breakdowns, metrics, and Google navigation links operators can act on immediately.",
          "Çıktı sadece skor veya matrix değil. Harita, araç kırılımı, metrikler ve operatörün hemen kullanabileceği Google navigasyon linklerine dönüşüyor."
        ),
      },
      {
        title: localized("Operational copilot layer", "Operasyonel copilot katmanı"),
        description: localized(
          "Gemini is used to extract constraints from notes and summarize warnings rather than replace the core solver.",
          "Gemini, solver'in yerine geçmek için değil, notlardan constraint çıkarmak ve uyarı özetlemek için kullanılıyor."
        ),
      },
    ],
    workflow: [
      {
        title: localized("Upload and normalize", "Yükle ve normalize et"),
        description: localized(
          "Address files arrive in inconsistent formats and are normalized into a common delivery schema.",
          "Adres dosyaları tutarsız formatlarda geliyor ve ortak bir teslimat şemasına normalize ediliyor."
        ),
      },
      {
        title: localized("Preserve centers and size fleet", "Merkezleri koru ve filoyu boyutlandır"),
        description: localized(
          "Stops stay center-aware while the system estimates minimum vehicle count and capacity guidance.",
          "Duraklar merkez bilincini korurken sistem minimum araç sayısı ve kapasite rehberliği hesaplıyor."
        ),
      },
      {
        title: localized("Select routing provider", "Routing provider seç"),
        description: localized(
          "The operator chooses local, Google, or auto depending on cost, availability, and precision needs.",
          "Operatör maliyet, erişilebilirlik ve hassasiyet ihtiyacına göre local, Google veya auto seçimini yapıyor."
        ),
      },
      {
        title: localized("Generate artifact set", "Artifact set üret"),
        description: localized(
          "The job emits maps, route plans, metrics, and per-vehicle files that can be reviewed or shared.",
          "İş, haritalar, route planları, metrikler ve incelenip paylaşılabilecek araç bazlı dosyalar üretiyor."
        ),
      },
    ],
    architecture: [
      {
        title: localized("Interface layer", "Arayüz katmanı"),
        body: localizedList(
          [
            "The live deployment is a Streamlit product UI focused on dispatchers and operational review.",
            "The interface exposes upload, routing mode selection, center-aware vehicle setup, and artifact inspection.",
          ],
          [
            "Canlı deployment dispatcher ve operasyonel incelemeye odaklı bir Streamlit ürün arayüzü.",
            "Arayüz yükleme, routing modu seçimi, merkez bazlı araç kurulumu ve artifact incelemesini açıyor.",
          ]
        ),
      },
      {
        title: localized("Backend core", "Backend çekirdeği"),
        body: localizedList(
          [
            "FastAPI exposes job-oriented endpoints while the routing logic stays reusable behind a provider abstraction.",
            "The codebase includes setup scripts, health checks, systemd units, and Nginx examples, which signals deployment intent rather than a one-off script.",
          ],
          [
            "FastAPI job odaklı endpoint'ler açarken routing mantığı provider soyutlaması arkasında tekrar kullanılabilir kalıyor.",
            "Kod tabanı setup script'leri, health check'ler, systemd unit'leri ve Nginx örnekleri içeriyor; bu da tek seferlik script yerine deployment niyeti olduğunu gösteriyor.",
          ]
        ),
      },
      {
        title: localized("Optimization and artifact output", "Optimizasyon ve artifact çıktıları"),
        body: localizedList(
          [
            "Local routing uses graph generation, cached distance logic, and OR-Tools-driven solving.",
            "The result is serialized into JSON and HTML outputs that bridge engineering logic with field operations.",
          ],
          [
            "Local routing, graph üretimi, cache'lenen mesafe mantığı ve OR-Tools tabanlı çözüm kullanıyor.",
            "Sonuç, mühendislik mantığını saha operasyonlarına bağlayan JSON ve HTML çıktılarına serileştiriliyor.",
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
        "README, ibkocak.me adresini ana deployment olarak açıkça konumluyor.",
        "Repo içinde FastAPI endpoint'leri, provider modülleri, testler ve Linux deployment varlıkları bulunuyor.",
        "Artifact çıktıları route plan, metrikler ve araç bazlı HTML haritaları içeriyor.",
      ]
    ),
  },
  {
    slug: "stokchu",
    title: "Stokchu",
    year: "2026",
    featured: true,
    privacyMode: "private-anonymized",
    tag: localized("Cross-platform inventory operations system", "Çok platformlu stok operasyon sistemi"),
    summary: localized(
      "A private inventory and sales system that links mobile scanning devices, a desktop operations console, and a Spring-based backend through QR enrollment and warehouse-aware flows.",
      "Mobil tarama cihazları, desktop operasyon paneli ve Spring tabanlı backend'i QR enrollment ve depo bilinçli akışlarla bağlayan private bir stok ve satış sistemi."
    ),
    impact: localized(
      "The core idea is operational continuity: a device is paired from desktop, inventory moves through barcode flows on mobile, and transactions propagate into reporting, customers, and receipts.",
      "Temel fikir operasyonel süreklilik: cihaz desktop'tan eşlenir, mobilde barkod akışlarıyla stok hareket eder ve işlemler raporlama, müşteri ve receipt süreçlerine taşınır."
    ),
    role: localized("Product architecture, mobile flows, desktop UX, backend domain modeling", "Ürün mimarisi, mobil akışlar, desktop UX, backend domain modelleme"),
    status: localized("Private project, customer brand hidden", "Private proje, müşteri markası gizlendi"),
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
        label: localized("Discuss the project", "Projeyi konuşalım"),
        href: "mailto:phinn121@gmail.com?subject=Stokchu%20case%20study",
        external: true,
        style: "primary",
      },
    ],
    metrics: [
      metric("3 clients", "3 istemci", "Desktop, mobile, backend", "Desktop, mobil, backend"),
      metric("QR enrollment", "QR enrollment", "Device pairing", "Cihaz eşleştirme"),
      metric("Warehouse-aware", "Depo bilinçli", "Inventory model", "Envanter modeli"),
      metric("Receipt + mail", "Receipt + mail", "Transaction output", "İşlem çıktıları"),
    ],
    gallery: [
      {
        type: "video",
        src: "./assets/stokchu/stokchu-dashboard.mp4",
        poster: "./assets/stokchu/stokchu-dashboard-poster.png",
        mimeType: "video/mp4",
        alt: localized("Anonymized Stokchu dashboard preview", "Anonimleştirilmiş Stokchu dashboard önizlemesi"),
        caption: localized(
          "Runtime dashboard capture from the desktop product. Customer branding is intentionally masked inside the portfolio presentation.",
          "Desktop üründen alınmış canlı dashboard görüntüsü. Müşteri markası portföy sunumunda bilinçli olarak maskelendi."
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
          "Yerel Expo kaynağından doğrulanan enrollment, envanter, checkout ve işlem geçmişi akışlarını gösteren mobil yüzey panosu."
        ),
        sourceNote: "Generated from verified local mobile screen implementations because no reusable mobile runtime capture existed in the repository.",
      },
      {
        type: "diagram",
        src: "./assets/stokchu/stokchu-flow.svg",
        alt: localized("Stokchu workflow diagram", "Stokchu iş akışı diyagramı"),
        caption: localized(
          "How QR pairing, barcode flows, warehouse data, and receipts connect across the product.",
          "QR eşleştirme, barkod akışları, depo verisi ve receipt süreçlerinin ürün boyunca nasıl bağlandığı."
        ),
        sourceNote: "Generated from local desktop, mobile, and Spring backend source trees.",
      },
      {
        type: "diagram",
        src: "./assets/stokchu/stokchu-architecture.svg",
        alt: localized("Stokchu architecture diagram", "Stokchu mimari diyagramı"),
        caption: localized(
          "System layout from Electron operations console to Expo mobile client and Spring data services.",
          "Electron operasyon konsolundan Expo mobil istemciye ve Spring veri servislerine giden sistem düzeni."
        ),
        sourceNote: "Generated from local repository structure and verified source modules.",
      },
    ],
    features: [
      {
        title: localized("QR-based device enrollment", "QR tabanlı cihaz enrollment"),
        description: localized(
          "A mobile terminal is paired from the desktop product, then authorized into the correct backend and warehouse context.",
          "Mobil terminal desktop ürününden eşleştirilip doğru backend ve depo bağlamına alınıyor."
        ),
      },
      {
        title: localized("Barcode-first mobile workflow", "Barcode-first mobil akış"),
        description: localized(
          "Inventory lookup, cart building, checkout, and product add flows are driven around scanning rather than menu-heavy navigation.",
          "Envanter arama, sepet, checkout ve ürün ekleme akışları menü ağır gezinti yerine tarama etrafında şekilleniyor."
        ),
      },
      {
        title: localized("Warehouse and customer domain model", "Depo ve müşteri domain modeli"),
        description: localized(
          "The backend models products, warehouses, customers, devices, and transactions as first-class operational entities.",
          "Backend ürün, depo, müşteri, cihaz ve işlemleri birinci sınıf operasyonel varlıklar olarak modelliyor."
        ),
      },
      {
        title: localized("Transaction receipts and reporting", "İşlem receipt'leri ve raporlama"),
        description: localized(
          "Completed sales can feed transaction histories, reporting views, and PDF/email receipt generation.",
          "Tamamlanan satışlar işlem geçmişi, raporlama görünümleri ve PDF/email receipt üretimine akıyor."
        ),
      },
    ],
    workflow: [
      {
        title: localized("Create pairing session", "Eşleştirme oturumu oluştur"),
        description: localized(
          "Desktop generates a QR code and enrollment token for a new device.",
          "Desktop yeni bir cihaz için QR kodu ve enrollment token üretir."
        ),
      },
      {
        title: localized("Authorize mobile terminal", "Mobil terminali yetkilendir"),
        description: localized(
          "The mobile app scans the QR, resolves backend connection data, and completes warehouse assignment through WebSocket exchange.",
          "Mobil uygulama QR'i okur, backend bağlantı bilgisini çözer ve WebSocket değişimi ile depo atamasını tamamlar."
        ),
      },
      {
        title: localized("Operate inventory and sales", "Stok ve satış operasyonunu yürüt"),
        description: localized(
          "Products are located, adjusted, and sold through barcode-driven screens with customer-aware checkout.",
          "Ürünler barkod tabanlı ekranlar üzerinden bulunur, ayarlanır ve müşteri bilinçli checkout ile satılır."
        ),
      },
      {
        title: localized("Persist and report", "Kalıcı hale getir ve raporla"),
        description: localized(
          "Transactions flow into backend persistence, reporting screens, and optional receipt delivery.",
          "İşlemler backend kalıcılığına, raporlama ekranlarına ve opsiyonel receipt gönderimine akar."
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
            "Electron uygulaması raporlar, depolar, müşteriler ve cihaz enrollment'ini operasyon dashboard'u olarak sunuyor.",
            "Desktop tarafı mobil terminale ilk güvenilir oturumunu burada teslim ediyor.",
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
            "Expo istemcisi envanter, sepet, işlemler, ürün ekleme ve enrollment akışlarına yerel state ve backend senkronu ile odaklanıyor.",
            "Gezinme ve store mantığı desktop tipi çok panelli karmaşıklık yerine elde kullanım için optimize edildi.",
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
            "Backend ürünleri, cihazları, depoları ve işlemleri validation, security, WebSocket mesajlaşma, PDF render ve email servisleriyle modelliyor.",
            "Yerel geliştirme için ayrı bir mock Node backend var, ancak gerçek ürün omurgası Spring servisi.",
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
        "Yerel kaynak ağaçları ayrı sorumluluklara sahip desktop, mobile ve backend paketleri gösteriyor.",
        "Mobil ekranlar envanter, sepet, işlemler, ürün ekleme ve enrollment akışlarını içeriyor.",
        "Spring controller'ları ürün, işlem, depo, müşteri, cihaz ve enrollment alanlarını kapsıyor.",
      ]
    ),
  },
  {
    slug: "ft-transcendence",
    title: "ft_transcendence",
    year: "2026",
    featured: true,
    privacyMode: "public",
    tag: localized("Realtime Pong platform", "Gerçek zamanlı Pong platformu"),
    summary: localized(
      "A Docker-first full-stack Pong platform with local and multiplayer modes, chat, social features, tournament flows, and auth built around a Fastify + WebSocket backend.",
      "Fastify + WebSocket backend etrafında kurulu local ve multiplayer modlar, chat, sosyal özellikler, turnuva akışları ve auth içeren Docker-first full-stack Pong platformu."
    ),
    impact: localized(
      "The project goes beyond a game screen. It combines account flows, social graph behavior, tournament state, realtime sessions, and browser-side game rendering into one product surface.",
      "Proje tek bir oyun ekranının ötesine geçiyor. Hesap akışlarını, sosyal graf davranışını, turnuva durumunu, gerçek zamanlı oturumları ve tarayıcı içinde oyun render'ını aynı ürün yüzeyinde birleştiriyor."
    ),
    role: localized("Full-stack game platform engineering", "Full-stack oyun platformu mühendisliği"),
    status: localized(
      "Guest runtime captures and disposable profile capture verified locally",
      "Guest runtime capture'ları ve disposable profile görüntüsü yerelde doğrulandı"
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
      metric("4 gameplay surfaces", "4 oyun yüzeyi", "Single, classic, 2v2, tournament", "Single, classic, 2v2, tournament"),
      metric("Auth + 2FA + OAuth", "Auth + 2FA + OAuth", "Account system", "Hesap sistemi"),
      metric("Social + chat", "Sosyal + chat", "Product layer", "Ürün katmanı"),
      metric("Docker-first", "Docker-first", "Runtime model", "Çalışma modeli"),
    ],
    gallery: [
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-login.png",
        alt: localized("ft_transcendence login screen", "ft_transcendence login ekranı"),
        caption: localized(
          "Login view captured from the local project workspace.",
          "Yerel proje çalışma alanından alınmış login görüntüsü."
        ),
        sourceNote: "Existing verified local screenshot from workspace root.",
      },
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-guest-home.png",
        alt: localized("ft_transcendence guest home", "ft_transcendence guest home ekranı"),
        caption: localized(
          "Guest home state captured from the running stack, showing the unauthenticated gameplay entry points.",
          "Çalışan stack'ten alınmış guest home durumu; auth'suz gameplay giriş noktalarını gösteriyor."
        ),
        sourceNote: "Captured from the running local Docker stack on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-single-player.png",
        alt: localized("ft_transcendence single player game", "ft_transcendence single player oyunu"),
        caption: localized(
          "Single-player runtime capture showing the browser-rendered Pong surface and scoreboard shell.",
          "Tarayıcıda render edilen Pong sahası ve skor kabuğunu gösteren single-player runtime capture."
        ),
        sourceNote: "Captured from the running local Docker stack on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-tournament-queue.png",
        alt: localized("ft_transcendence tournament guest queue", "ft_transcendence turnuva guest kuyruğu"),
        caption: localized(
          "Guest tournament queue captured from the live local run, including bracket onboarding and queue state.",
          "Canlı yerel çalışmadan alınmış guest tournament queue görüntüsü; bracket onboarding ve kuyruk durumunu içeriyor."
        ),
        sourceNote: "Captured from the running local Docker stack on 2026-04-09.",
      },
      {
        type: "image",
        src: "./assets/transcendence/ft-transcendence-profile.png",
        alt: localized("ft_transcendence profile page", "ft_transcendence profil sayfası"),
        caption: localized(
          "Profile page captured after creating a disposable local account to verify the authenticated product surface.",
          "Kimlik doğrulanmış ürün yüzeyini doğrulamak için disposable yerel hesap oluşturulduktan sonra alınmış profil sayfası."
        ),
        sourceNote: "Captured from the running local Docker stack on 2026-04-09 after disposable signup.",
      },
      {
        type: "diagram",
        src: "./assets/transcendence/transcendence-system.svg",
        alt: localized("ft_transcendence system diagram", "ft_transcendence sistem diyagramı"),
        caption: localized(
          "Product map across Fastify services, SQLite persistence, realtime routes, and browser-side page classes.",
          "Fastify servisleri, SQLite kalıcılığı, gerçek zamanlı route'lar ve tarayıcı taraflı page sınıfları arasındaki ürün haritası."
        ),
        sourceNote: "Generated from README and verified source structure.",
      },
    ],
    features: [
      {
        title: localized("Multiple game modes", "Çoklu oyun modları"),
        description: localized(
          "Single-player, local 1v1, classic multiplayer, 2v2, and tournament flows coexist inside one interface model.",
          "Single-player, local 1v1, classic multiplayer, 2v2 ve turnuva akışlarının tamamı tek bir arayüz modeli içinde birlikte çalışıyor."
        ),
      },
      {
        title: localized("Account and security layer", "Hesap ve güvenlik katmanı"),
        description: localized(
          "JWT cookies, Google OAuth hooks, password flows, and 2FA routes push the project beyond a demo game.",
          "JWT cookie'leri, Google OAuth akışları, şifre süreçleri ve 2FA route'ları projeyi demo oyunun ötesine taşıyor."
        ),
      },
      {
        title: localized("Social product features", "Sosyal ürün özellikleri"),
        description: localized(
          "Friends, blocked users, user search, chat rooms, match history, and tournament history are treated as first-class product surfaces.",
          "Arkadaşlar, engellenen kullanıcılar, kullanıcı arama, chat odaları, maç geçmişi ve turnuva geçmişi birinci sınıf ürün yüzeyleri olarak ele alınıyor."
        ),
      },
      {
        title: localized("Realtime state handling", "Gerçek zamanlı durum yönetimi"),
        description: localized(
          "WebSocket-backed game and tournament state is handled alongside standard REST account and data routes.",
          "WebSocket destekli oyun ve turnuva durumu, klasik REST hesap ve veri route'larıyla birlikte yönetiliyor."
        ),
      },
    ],
    workflow: [
      {
        title: localized("Bootstrap through Docker", "Docker ile bootstrap et"),
        description: localized(
          "The stack is designed to build and run through Docker Compose with a combined startup script.",
          "Stack, Docker Compose ve birleşik başlangıç script'i ile build edilip çalışmak üzere tasarlanmış."
        ),
      },
      {
        title: localized("Authenticate or join as guest", "Kimlik doğrula ya da guest olarak gir"),
        description: localized(
          "Some paths require full auth while local and guest-oriented gameplay surfaces remain easier to enter.",
          "Bazı akışlar tam auth isterken local ve guest odaklı gameplay yüzeyleri daha kolay girilebilir kalıyor."
        ),
      },
      {
        title: localized("Move into realtime sessions", "Gerçek zamanlı oturumlara geç"),
        description: localized(
          "Game rooms and tournament flows open WebSocket channels that drive browser-side rendering and state transitions.",
          "Oyun odaları ve turnuva akışlarında tarayıcı taraflı render ve durum geçişlerini süren WebSocket kanalları açılıyor."
        ),
      },
      {
        title: localized("Persist player history", "Oyuncu geçmişini kalıcı hale getir"),
        description: localized(
          "Match results, friendships, tournament history, and profile stats are stored into SQLite-backed product state.",
          "Maç sonuçları, arkadaşlıklar, turnuva geçmişi ve profil istatistikleri SQLite tabanlı ürün durumuna yazılıyor."
        ),
      },
    ],
    architecture: [
      {
        title: localized("Backend service layer", "Backend servis katmanı"),
        body: localizedList(
          [
            "Fastify handles auth, user, chat, game, and admin routes while also registering WebSocket endpoints.",
            "SQLite keeps the product state local and portable for a 42-style team project workflow.",
          ],
          [
            "Fastify auth, user, chat, game ve admin route'larını yönetirken WebSocket endpoint'lerini de kaydediyor.",
            "SQLite ürün durumunu 42 tarzı takım projesi akışı için yerel ve taşınabilir tutuyor.",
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
            "Frontend React kullanmayan bir TypeScript SPA. Page sınıfları DOM'u doğrudan render ediyor ve gezinmeyi global state ile koordine ediyor.",
            "Bu yaklaşım projeyi framework ağır soyutlamalar yerine sistem programlamaya daha yakın açık kontrol alanında tutuyor.",
          ]
        ),
      },
      {
        title: localized("Gameplay and product shell", "Gameplay ve ürün kabuğu"),
        body: localizedList(
          [
            "Local gameplay, multiplayer canvases, profile pages, chat, and tournaments all live under one visual system.",
            "It is effectively a game product platform, not only a game loop implementation.",
          ],
          [
            "Local gameplay, multiplayer canvas'lar, profil sayfaları, chat ve turnuvalar aynı görsel sistem altında yaşıyor.",
            "Yani yalnızca bir oyun döngüsü implementasyonu değil, bir oyun ürün platformu.",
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
        "Repo login, signup, profil, arkadaşlar, engellenenler, chat, maç geçmişi ve turnuvalar için ayrı sayfalar içeriyor.",
        "Backend route'ları auth, user, chat, game, admin ve 2FA yüzeylerini kapsıyor.",
        "Mevcut yerel veritabanı var ama boş; bu nedenle daha zengin profil capture için signup veya seed veri gerekiyor.",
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
      "Manuel socket yönetimi, poll tabanlı eşzamanlılık, CGI, upload, redirect ve config parsing içeren nginx benzeri bir HTTP server."
    ),
    terminalLabel: localized("verified run", "doğrulanmış çalışma"),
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
      "Parsing, environment yönetimi, pipe, redirection ve builtin execution içeren bir shell implementasyonu."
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
      "Map validation, erişebilirlik kontrolü, collectible kuralları ve custom sprite render içeren küçük bir 2D oyun."
    ),
    media: {
      src: "./assets/archive/so-long-demo.gif",
      alt: localized("SO_LONG preview", "SO_LONG önizleme"),
    },
    terminalLabel: localized("runtime demo", "çalışma demosu"),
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
      "Büyük girdilerde median etrafında partition yapan ve yalnız izinli stack operasyonlarını üreten kısıtlı bir sorting motoru."
    ),
    terminalLabel: localized("example output", "örnek çıktı"),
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
      "Daha sonraki sistem projeleri için temel bağımlılık haline gelen custom bir standart kütüphane alt kümesi."
    ),
    terminalLabel: localized("library surface", "kütüphane yüzeyi"),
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
      "Çağrılar arasında okunmayan parçayı koruyan ve bonus tarafında çoklu FD davranışı destekleyen satır satır okuyucu."
    ),
    terminalLabel: localized("usage pattern", "kullanım deseni"),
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
      "Zorunlu conversion set'ini kapsayan ve static library olarak paketlenmiş custom printf implementasyonu."
    ),
    terminalLabel: localized("supported conversions", "desteklenen dönüşümler"),
    terminalLines: [
      "%c %s %p",
      "%d %i %u",
      "%x %X %%",
      "libftprintf.a",
    ],
  },
];
