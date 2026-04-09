(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))u(l);new MutationObserver(l=>{for(const p of l)if(p.type==="childList")for(const v of p.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&u(v)}).observe(document,{childList:!0,subtree:!0});function o(l){const p={};return l.integrity&&(p.integrity=l.integrity),l.referrerPolicy&&(p.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?p.credentials="include":l.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function u(l){if(l.ep)return;l.ep=!0;const p=o(l);fetch(l.href,p)}})();const e=(a,r)=>({en:a,tr:r}),d=(a,r)=>({en:a,tr:r}),c=(a,r,o,u)=>({value:e(a,r),label:e(o,u)}),s={name:"Ibrahim Kocak",handle:"phinn12",siteUrl:"https://phinn12.github.io",location:e("Istanbul, Turkey","İstanbul, Türkiye"),email:"phinn121@gmail.com",github:"https://github.com/phinn12",linkedin:"https://www.linkedin.com/in/ibrahim-kocak42/",cv:"./assets/cv/ibrahim-kocak-cv.pdf",cvView:"https://drive.google.com/file/d/1S4IJ6zHeleoyVqF5hwlywm87TFxSYmUy/view?usp=sharing",socialCard:"./assets/brand/portfolio-social-card.png"},n={nav:{work:e("Featured Work","Öne Çıkan İşler"),archive:e("Archive","Arşiv"),cv:e("CV","Özgeçmiş"),contact:e("Contact","İletişim")},heroEyebrow:e("Systems, routing, realtime products","Sistemler, rota optimizasyonu, gerçek zamanlı ürünler"),heroTitle:e("I design practical software from low-level systems up to operational products.","Düşük seviye sistemlerden operasyonel ürünlere kadar pratik yazılımlar tasarlıyorum."),heroSummary:e("Software Development Engineer candidate at 42 Istanbul with hands-on experience in backend systems, low-level programming, route optimization, and practical product delivery.","42 İstanbul'da eğitim alan, backend sistemleri, düşük seviye programlama, rota optimizasyonu ve pratik ürün geliştirme alanlarında çalışan bir Software Development Engineer adayıyım."),heroCtaPrimary:e("View Featured Work","Öne Çıkan Projeleri İncele"),heroCtaSecondary:e("Download CV","CV İndir"),heroCtaGhost:e("Jump to Contact","İletişime Git"),aboutTitle:e("About","Hakkımda"),aboutIntro:e("I build software where systems knowledge and operational product thinking need to work together. The strongest base in my CV is low-level engineering, but I apply it to products that solve real workflow problems.","CV'mdeki en güçlü eksen, sistem bilgisi ile operasyonel ürün düşüncesinin birlikte çalıştığı alan. Düşük seviye mühendislik temeline sahibim ama bunu gerçek iş akışlarını çözen ürünlere uyguluyorum."),aboutBody:d(["I completed the 42 Common Core and I am currently progressing through the RNCP phase, building on a strong base in C, C++, system calls, memory management, multithreading, networking, and Unix-based development.","My projects range from system-level work such as web servers, shell implementation, and synchronization problems to backend-driven products like route planning and inventory systems.","I focus on backend engineering, performance-oriented development, and writing software that stays reliable and maintainable under real operational use."],["42 Common Core'u tamamladım ve şu anda RNCP sürecinde ilerliyorum. Temelim C, C++, system call'lar, memory management, multithreading, networking ve Unix tabanlı geliştirme üzerine kurulu.","Projelerim web sunucusu, shell implementasyonu ve senkronizasyon problemleri gibi sistem seviyesindeki işlerden rota planlama ve stok yönetimi gibi backend odaklı ürünlere kadar uzanıyor.","Odak alanım backend mühendisliği, performans odaklı geliştirme ve gerçek operasyon yükü altında güvenilir kalabilen yazılımlar üretmek."]),experienceTitle:e("Experience","Deneyim"),skillsTitle:e("42 / Skills","42 / Yetkinlikler"),featuredTitle:e("Featured Work","Öne Çıkan İşler"),archiveTitle:e("42 Systems Archive","42 Sistem Arşivi"),archiveIntro:e("Foundational projects where I built the low-level habits behind the newer product work.","Yeni ürün işlerinin arkasındaki düşük seviye alışkanlıkları kurduğum temel projeler."),cvTitle:e("CV Snapshot","CV Özeti"),cvBody:e("The CV and this portfolio now tell the same story: backend and low-level systems foundations, practical product delivery, and a clear interest in reliable software design.","CV ve bu portföy artık aynı çizgiyi anlatıyor: backend ve düşük seviye sistem temeli, pratik ürün teslimi ve güvenilir yazılım tasarımına net bir ilgi."),contactTitle:e("Contact","İletişim"),contactBody:e("I am interested in backend, systems, platform, and product engineering work where implementation quality matters.","İmplementasyon kalitesinin belirleyici olduğu backend, sistem, platform ve ürün mühendisliği işleriyle ilgileniyorum."),footer:e("Built as a static GitHub Pages portfolio with typed content and normalized local media assets.","Typed içerik katmanı ve normalize edilmiş yerel medya varlıkları ile GitHub Pages için statik olarak oluşturuldu.")},C=[c("3 case studies","3 vaka analizi","Featured projects","Öne çıkan proje"),c("Common Core complete","Common Core tamamlandı","42 status","42 durumu"),c("RNCP in progress","RNCP devam ediyor","Current phase","Mevcut faz"),c("Desktop + Mobile + Backend","Desktop + Mobile + Backend","Product delivery","Ürün teslimi")],x=[{period:"2021 - 2023",company:"Resanay Accessory / Trendyol Marketplace",role:e("Social Media & Marketplace Applications Manager","Sosyal Medya ve Pazaryeri Uygulamaları Yöneticisi"),bullets:d(["Managed product listings, customer communication, and campaign performance.","Worked inside live marketplace constraints rather than only technical abstractions."],["Ürün listeleme, müşteri iletişimleri ve kampanya performanslarını yönettim.","Sadece teknik soyutlamalarla değil, canlı pazaryeri kısıtlarıyla çalıştım."])},{period:"2019 - 2021",company:"Noyipa LTD. STI.",role:e("Online Sales Manager","Online Satış Yöneticisi"),bullets:d(["Oversaw online sales operations, customer coordination, and logistics handling.","Built the operational perspective that later fed directly into routing and inventory products."],["Online satış operasyonları, müşteri koordinasyonu ve lojistik süreçlerini yönettim.","Daha sonra rota ve stok ürünlerine taşınan operasyonel bakış açısını bu dönemde kazandım."])}],P=[{title:e("Systems Programming","Sistem Programlama"),items:["C","C++","Unix","Memory management","Multithreading","Data structures"]},{title:e("Product Engineering","Ürün Mühendisliği"),items:["TypeScript","Python","Java","Fastify","Spring Boot","SQLite","PostgreSQL"]},{title:e("Client Platforms","İstemci Platformları"),items:["Vite","Electron","React","React Native","Expo","WebSockets","QR flows"]},{title:e("Operations & Delivery","Operasyon ve Teslim"),items:["Docker","Nginx","Route planning","API design","Inventory flows","Realtime UX"]}],b=[{slug:"nexusroute",title:"NexusRoute",year:"2026",featured:!0,privacyMode:"public",tag:e("Cargo route planning platform","Kargo rota planlama platformu"),summary:e("A delivery route planning product that normalizes messy address files, preserves depot logic, computes practical routes, and emits operator-ready maps and artifacts.","Dağıtım merkezli adres dosyalarını normalize eden, merkez mantığını koruyan, pratik rotalar hesaplayan ve operatör kullanımı için harita ile çıktılar üreten bir teslimat rota platformu."),impact:e("Turns spreadsheet-style logistics input into a repeatable planning workflow with provider fallback, vehicle guidance, Google navigation links, and AI-assisted constraint extraction.","Tablo benzeri lojistik girdisini provider fallback, araç rehberliği, Google navigasyon linkleri ve yapay zeka destekli constraint çıkarma ile tekrar edilebilir bir planlama akışına çeviriyor."),role:e("Product design, routing architecture, backend integration","Ürün tasarımı, routing mimarisi, backend entegrasyonu"),status:e("Live on ibkocak.me","ibkocak.me üzerinde canlı"),stack:["Python","Streamlit","FastAPI","OR-Tools","OSMnx","NetworkX","Folium","Google Maps APIs","Gemini","Pytest"],links:[{label:e("Live deployment","Canlı deployment"),href:"https://ibkocak.me",external:!0,style:"primary"},{label:e("GitHub repository","GitHub deposu"),href:"https://github.com/phinn12/NexusRoute",external:!0,style:"secondary"}],metrics:[c("3 routing modes","3 routing modu","Provider strategy","Provider stratejisi"),c("Multi-depot","Çok merkezli","Operational scope","Operasyon kapsamı"),c("HTML + JSON artifacts","HTML + JSON çıktılar","Output layer","Çıktı katmanı"),c("AI-assisted notes","AI destekli notlar","Copilot support","Copilot desteği")],gallery:[{type:"image",src:"./assets/nexusroute/nexusroute-route-map-clean.png",alt:e("NexusRoute overview route artifact","NexusRoute genel rota artifact'i"),caption:e("A real generated overview artifact showing clustered stops, center grouping, and route geometry after the optimization pass.","Optimizasyon geçişinden sonra clustered durakları, merkez gruplanmasını ve rota geometrisini gösteren gerçek bir overview artifact'i."),sourceNote:"Captured from a generated local route artifact on 2026-04-09."},{type:"image",src:"./assets/nexusroute/nexusroute-vehicle-map-clean.png",alt:e("NexusRoute vehicle route map","NexusRoute araç rota haritası"),caption:e("Vehicle-level HTML map artifact used for dispatch review, route checks, and per-vehicle coordination.","Dispatch incelemesi, rota kontrolü ve araç bazlı koordinasyon için kullanılan araç seviyesinde HTML harita artifact'i."),sourceNote:"Captured from a generated local vehicle map artifact on 2026-04-09."},{type:"image",src:"./assets/nexusroute/nexusroute-live-site.png",alt:e("Live NexusRoute deployment screenshot","Canlı NexusRoute deployment ekran görüntüsü"),caption:e("Current live deployment at ibkocak.me showing the upload and operations entry surface.","ibkocak.me üzerindeki güncel canlı deployment'in yükleme ve operasyon giriş yüzeyi."),sourceNote:"Captured from the live deployment on 2026-04-09."},{type:"diagram",src:"./assets/nexusroute/nexusroute-system.svg",alt:e("NexusRoute system diagram","NexusRoute sistem diyagramı"),caption:e("Repo-backed system view: Streamlit UI, FastAPI job layer, provider adapters, and artifact generation.","Repo temelli sistem görünümü: Streamlit arayüzü, FastAPI job katmanı, provider adapter'ları ve artifact üretimi."),sourceNote:"Generated from repository structure and README verified on 2026-04-09."},{type:"diagram",src:"./assets/nexusroute/nexusroute-flow.svg",alt:e("NexusRoute workflow diagram","NexusRoute iş akışı diyagramı"),caption:e("Operational flow from uploaded address files to route maps, metrics, and vehicle-level outputs.","Yüklenen adres dosyalarından rota haritaları, metrikler ve araç bazlı çıktılara giden operasyonel akış."),sourceNote:"Generated from README workflow and live deployment behavior."},{type:"diagram",src:"./assets/nexusroute/nexusroute-artifacts.svg",alt:e("NexusRoute artifact layout","NexusRoute artifact düzeni"),caption:e("Artifacts produced per routing job: normalized data, route plan, metrics, and vehicle maps.","Her rota işi için üretilen çıktılar: normalize veri, route plan, metrikler ve araç haritaları."),sourceNote:"Generated from README artifact contract."}],features:[{title:e("Normalization-first input handling","Normalization-first veri girişi"),description:e("Uploads accept multiple file types and collapse them into a consistent routing schema before optimization starts.","Yüklemeler farklı dosya tiplerini kabul ediyor ve optimizasyondan önce bunları tutarlı bir routing şemasına indiriyor.")},{title:e("Provider fallback strategy","Provider fallback stratejisi"),description:e("Routes can run with local optimization, Google-backed routing, or an automatic fallback path depending on environment and data quality.","Rotalar local optimizasyon, Google destekli routing veya ortama ve veri kalitesine göre otomatik fallback ile çalışabiliyor.")},{title:e("Operator-ready artifacts","Operatör hazır çıktılar"),description:e("The output is not only a score or matrix. It becomes maps, vehicle breakdowns, metrics, and Google navigation links operators can act on immediately.","Çıktı sadece skor veya matrix değil. Harita, araç kırılımı, metrikler ve operatörün hemen kullanabileceği Google navigasyon linklerine dönüşüyor.")},{title:e("Operational copilot layer","Operasyonel copilot katmanı"),description:e("Gemini is used to extract constraints from notes and summarize warnings rather than replace the core solver.","Gemini, solver'in yerine geçmek için değil, notlardan constraint çıkarmak ve uyarı özetlemek için kullanılıyor.")}],workflow:[{title:e("Upload and normalize","Yükle ve normalize et"),description:e("Address files arrive in inconsistent formats and are normalized into a common delivery schema.","Adres dosyaları tutarsız formatlarda geliyor ve ortak bir teslimat şemasına normalize ediliyor.")},{title:e("Preserve centers and size fleet","Merkezleri koru ve filoyu boyutlandır"),description:e("Stops stay center-aware while the system estimates minimum vehicle count and capacity guidance.","Duraklar merkez bilincini korurken sistem minimum araç sayısı ve kapasite rehberliği hesaplıyor.")},{title:e("Select routing provider","Routing provider seç"),description:e("The operator chooses local, Google, or auto depending on cost, availability, and precision needs.","Operatör maliyet, erişilebilirlik ve hassasiyet ihtiyacına göre local, Google veya auto seçimini yapıyor.")},{title:e("Generate artifact set","Artifact set üret"),description:e("The job emits maps, route plans, metrics, and per-vehicle files that can be reviewed or shared.","İş, haritalar, route planları, metrikler ve incelenip paylaşılabilecek araç bazlı dosyalar üretiyor.")}],architecture:[{title:e("Interface layer","Arayüz katmanı"),body:d(["The live deployment is a Streamlit product UI focused on dispatchers and operational review.","The interface exposes upload, routing mode selection, center-aware vehicle setup, and artifact inspection."],["Canlı deployment dispatcher ve operasyonel incelemeye odaklı bir Streamlit ürün arayüzü.","Arayüz yükleme, routing modu seçimi, merkez bazlı araç kurulumu ve artifact incelemesini açıyor."])},{title:e("Backend core","Backend çekirdeği"),body:d(["FastAPI exposes job-oriented endpoints while the routing logic stays reusable behind a provider abstraction.","The codebase includes setup scripts, health checks, systemd units, and Nginx examples, which signals deployment intent rather than a one-off script."],["FastAPI job odaklı endpoint'ler açarken routing mantığı provider soyutlaması arkasında tekrar kullanılabilir kalıyor.","Kod tabanı setup script'leri, health check'ler, systemd unit'leri ve Nginx örnekleri içeriyor; bu da tek seferlik script yerine deployment niyeti olduğunu gösteriyor."])},{title:e("Optimization and artifact output","Optimizasyon ve artifact çıktıları"),body:d(["Local routing uses graph generation, cached distance logic, and OR-Tools-driven solving.","The result is serialized into JSON and HTML outputs that bridge engineering logic with field operations."],["Local routing, graph üretimi, cache'lenen mesafe mantığı ve OR-Tools tabanlı çözüm kullanıyor.","Sonuç, mühendislik mantığını saha operasyonlarına bağlayan JSON ve HTML çıktılarına serileştiriliyor."])}],evidence:d(["README explicitly positions ibkocak.me as the primary deployment.","The repo contains FastAPI endpoints, provider modules, tests, and Linux deployment assets.","Artifact outputs include route plans, metrics, and vehicle-level HTML maps."],["README, ibkocak.me adresini ana deployment olarak açıkça konumluyor.","Repo içinde FastAPI endpoint'leri, provider modülleri, testler ve Linux deployment varlıkları bulunuyor.","Artifact çıktıları route plan, metrikler ve araç bazlı HTML haritaları içeriyor."])},{slug:"stokchu",title:"Stokchu",year:"2026",featured:!0,privacyMode:"private-anonymized",tag:e("Cross-platform inventory operations system","Çok platformlu stok operasyon sistemi"),summary:e("A private inventory and sales system that links mobile scanning devices, a desktop operations console, and a Spring-based backend through QR enrollment and warehouse-aware flows.","Mobil tarama cihazları, desktop operasyon paneli ve Spring tabanlı backend'i QR enrollment ve depo bilinçli akışlarla bağlayan private bir stok ve satış sistemi."),impact:e("The core idea is operational continuity: a device is paired from desktop, inventory moves through barcode flows on mobile, and transactions propagate into reporting, customers, and receipts.","Temel fikir operasyonel süreklilik: cihaz desktop'tan eşlenir, mobilde barkod akışlarıyla stok hareket eder ve işlemler raporlama, müşteri ve receipt süreçlerine taşınır."),role:e("Product architecture, mobile flows, desktop UX, backend domain modeling","Ürün mimarisi, mobil akışlar, desktop UX, backend domain modelleme"),status:e("Private project, customer brand hidden","Private proje, müşteri markası gizlendi"),stack:["Electron","React","TypeScript","Expo","React Native","Zustand","Spring Boot","PostgreSQL","WebSocket","MapStruct","OpenHTMLtoPDF"],links:[{label:e("Discuss the project","Projeyi konuşalım"),href:"mailto:phinn121@gmail.com?subject=Stokchu%20case%20study",external:!0,style:"primary"}],metrics:[c("3 clients","3 istemci","Desktop, mobile, backend","Desktop, mobil, backend"),c("QR enrollment","QR enrollment","Device pairing","Cihaz eşleştirme"),c("Warehouse-aware","Depo bilinçli","Inventory model","Envanter modeli"),c("Receipt + mail","Receipt + mail","Transaction output","İşlem çıktıları")],gallery:[{type:"video",src:"./assets/stokchu/stokchu-dashboard.mp4",poster:"./assets/stokchu/stokchu-dashboard-poster.png",mimeType:"video/mp4",alt:e("Anonymized Stokchu dashboard preview","Anonimleştirilmiş Stokchu dashboard önizlemesi"),caption:e("Runtime dashboard capture from the desktop product. Customer branding is intentionally masked inside the portfolio presentation.","Desktop üründen alınmış canlı dashboard görüntüsü. Müşteri markası portföy sunumunda bilinçli olarak maskelendi."),sourceNote:"Captured from local product video supplied in the workspace.",masked:!0},{type:"diagram",src:"./assets/stokchu/stokchu-mobile-surface.svg",alt:e("Stokchu mobile screen board","Stokchu mobil ekran panosu"),caption:e("Verified mobile surface board covering enrollment, inventory, checkout, and transaction history flows derived from the local Expo source.","Yerel Expo kaynağından doğrulanan enrollment, envanter, checkout ve işlem geçmişi akışlarını gösteren mobil yüzey panosu."),sourceNote:"Generated from verified local mobile screen implementations because no reusable mobile runtime capture existed in the repository."},{type:"diagram",src:"./assets/stokchu/stokchu-flow.svg",alt:e("Stokchu workflow diagram","Stokchu iş akışı diyagramı"),caption:e("How QR pairing, barcode flows, warehouse data, and receipts connect across the product.","QR eşleştirme, barkod akışları, depo verisi ve receipt süreçlerinin ürün boyunca nasıl bağlandığı."),sourceNote:"Generated from local desktop, mobile, and Spring backend source trees."},{type:"diagram",src:"./assets/stokchu/stokchu-architecture.svg",alt:e("Stokchu architecture diagram","Stokchu mimari diyagramı"),caption:e("System layout from Electron operations console to Expo mobile client and Spring data services.","Electron operasyon konsolundan Expo mobil istemciye ve Spring veri servislerine giden sistem düzeni."),sourceNote:"Generated from local repository structure and verified source modules."}],features:[{title:e("QR-based device enrollment","QR tabanlı cihaz enrollment"),description:e("A mobile terminal is paired from the desktop product, then authorized into the correct backend and warehouse context.","Mobil terminal desktop ürününden eşleştirilip doğru backend ve depo bağlamına alınıyor.")},{title:e("Barcode-first mobile workflow","Barcode-first mobil akış"),description:e("Inventory lookup, cart building, checkout, and product add flows are driven around scanning rather than menu-heavy navigation.","Envanter arama, sepet, checkout ve ürün ekleme akışları menü ağır gezinti yerine tarama etrafında şekilleniyor.")},{title:e("Warehouse and customer domain model","Depo ve müşteri domain modeli"),description:e("The backend models products, warehouses, customers, devices, and transactions as first-class operational entities.","Backend ürün, depo, müşteri, cihaz ve işlemleri birinci sınıf operasyonel varlıklar olarak modelliyor.")},{title:e("Transaction receipts and reporting","İşlem receipt'leri ve raporlama"),description:e("Completed sales can feed transaction histories, reporting views, and PDF/email receipt generation.","Tamamlanan satışlar işlem geçmişi, raporlama görünümleri ve PDF/email receipt üretimine akıyor.")}],workflow:[{title:e("Create pairing session","Eşleştirme oturumu oluştur"),description:e("Desktop generates a QR code and enrollment token for a new device.","Desktop yeni bir cihaz için QR kodu ve enrollment token üretir.")},{title:e("Authorize mobile terminal","Mobil terminali yetkilendir"),description:e("The mobile app scans the QR, resolves backend connection data, and completes warehouse assignment through WebSocket exchange.","Mobil uygulama QR'i okur, backend bağlantı bilgisini çözer ve WebSocket değişimi ile depo atamasını tamamlar.")},{title:e("Operate inventory and sales","Stok ve satış operasyonunu yürüt"),description:e("Products are located, adjusted, and sold through barcode-driven screens with customer-aware checkout.","Ürünler barkod tabanlı ekranlar üzerinden bulunur, ayarlanır ve müşteri bilinçli checkout ile satılır.")},{title:e("Persist and report","Kalıcı hale getir ve raporla"),description:e("Transactions flow into backend persistence, reporting screens, and optional receipt delivery.","İşlemler backend kalıcılığına, raporlama ekranlarına ve opsiyonel receipt gönderimine akar.")}],architecture:[{title:e("Desktop operations console","Desktop operasyon konsolu"),body:d(["The Electron app exposes reports, warehouses, customers, and device enrollment as an operations dashboard.","This is the coordination point where the desktop side hands a mobile terminal its first trusted session."],["Electron uygulaması raporlar, depolar, müşteriler ve cihaz enrollment'ini operasyon dashboard'u olarak sunuyor.","Desktop tarafı mobil terminale ilk güvenilir oturumunu burada teslim ediyor."])},{title:e("Mobile terminal","Mobil terminal"),body:d(["The Expo client focuses on inventory, cart, transactions, product add, and enrollment flows with local state plus backend sync.","Navigation and store logic are optimized for handheld use, not for desktop-style multi-panel complexity."],["Expo istemcisi envanter, sepet, işlemler, ürün ekleme ve enrollment akışlarına yerel state ve backend senkronu ile odaklanıyor.","Gezinme ve store mantığı desktop tipi çok panelli karmaşıklık yerine elde kullanım için optimize edildi."])},{title:e("Spring domain backend","Spring domain backend"),body:d(["The backend models products, devices, warehouses, and transactions with validation, security, WebSocket messaging, PDF rendering, and email services.","A separate mock Node backend exists for local development, but the real product backbone is the Spring service."],["Backend ürünleri, cihazları, depoları ve işlemleri validation, security, WebSocket mesajlaşma, PDF render ve email servisleriyle modelliyor.","Yerel geliştirme için ayrı bir mock Node backend var, ancak gerçek ürün omurgası Spring servisi."])}],evidence:d(["The local source trees show desktop, mobile, and backend packages with distinct responsibilities.","Mobile screens include inventory, cart, transactions, product add, and enrollment flows.","Spring controllers cover products, transactions, warehouses, customers, devices, and enrollment."],["Yerel kaynak ağaçları ayrı sorumluluklara sahip desktop, mobile ve backend paketleri gösteriyor.","Mobil ekranlar envanter, sepet, işlemler, ürün ekleme ve enrollment akışlarını içeriyor.","Spring controller'ları ürün, işlem, depo, müşteri, cihaz ve enrollment alanlarını kapsıyor."])},{slug:"ft-transcendence",title:"ft_transcendence",year:"2026",featured:!0,privacyMode:"public",tag:e("Realtime Pong platform","Gerçek zamanlı Pong platformu"),summary:e("A Docker-first full-stack Pong platform with local and multiplayer modes, chat, social features, tournament flows, and auth built around a Fastify + WebSocket backend.","Fastify + WebSocket backend etrafında kurulu local ve multiplayer modlar, chat, sosyal özellikler, turnuva akışları ve auth içeren Docker-first full-stack Pong platformu."),impact:e("The project goes beyond a game screen. It combines account flows, social graph behavior, tournament state, realtime sessions, and browser-side game rendering into one product surface.","Proje tek bir oyun ekranının ötesine geçiyor. Hesap akışlarını, sosyal graf davranışını, turnuva durumunu, gerçek zamanlı oturumları ve tarayıcı içinde oyun render'ını aynı ürün yüzeyinde birleştiriyor."),role:e("Full-stack game platform engineering","Full-stack oyun platformu mühendisliği"),status:e("Guest runtime captures and disposable profile capture verified locally","Guest runtime capture'ları ve disposable profile görüntüsü yerelde doğrulandı"),stack:["TypeScript","Fastify","SQLite","WebSocket","Vite","Docker Compose","JWT","OAuth","2FA"],links:[{label:e("GitHub repository","GitHub deposu"),href:"https://github.com/phinn12/ft_transcendence",external:!0,style:"primary"}],metrics:[c("4 gameplay surfaces","4 oyun yüzeyi","Single, classic, 2v2, tournament","Single, classic, 2v2, tournament"),c("Auth + 2FA + OAuth","Auth + 2FA + OAuth","Account system","Hesap sistemi"),c("Social + chat","Sosyal + chat","Product layer","Ürün katmanı"),c("Docker-first","Docker-first","Runtime model","Çalışma modeli")],gallery:[{type:"image",src:"./assets/transcendence/ft-transcendence-login.png",alt:e("ft_transcendence login screen","ft_transcendence login ekranı"),caption:e("Login view captured from the local project workspace.","Yerel proje çalışma alanından alınmış login görüntüsü."),sourceNote:"Existing verified local screenshot from workspace root."},{type:"image",src:"./assets/transcendence/ft-transcendence-guest-home.png",alt:e("ft_transcendence guest home","ft_transcendence guest home ekranı"),caption:e("Guest home state captured from the running stack, showing the unauthenticated gameplay entry points.","Çalışan stack'ten alınmış guest home durumu; auth'suz gameplay giriş noktalarını gösteriyor."),sourceNote:"Captured from the running local Docker stack on 2026-04-09."},{type:"image",src:"./assets/transcendence/ft-transcendence-single-player.png",alt:e("ft_transcendence single player game","ft_transcendence single player oyunu"),caption:e("Single-player runtime capture showing the browser-rendered Pong surface and scoreboard shell.","Tarayıcıda render edilen Pong sahası ve skor kabuğunu gösteren single-player runtime capture."),sourceNote:"Captured from the running local Docker stack on 2026-04-09."},{type:"image",src:"./assets/transcendence/ft-transcendence-tournament-queue.png",alt:e("ft_transcendence tournament guest queue","ft_transcendence turnuva guest kuyruğu"),caption:e("Guest tournament queue captured from the live local run, including bracket onboarding and queue state.","Canlı yerel çalışmadan alınmış guest tournament queue görüntüsü; bracket onboarding ve kuyruk durumunu içeriyor."),sourceNote:"Captured from the running local Docker stack on 2026-04-09."},{type:"image",src:"./assets/transcendence/ft-transcendence-profile.png",alt:e("ft_transcendence profile page","ft_transcendence profil sayfası"),caption:e("Profile page captured after creating a disposable local account to verify the authenticated product surface.","Kimlik doğrulanmış ürün yüzeyini doğrulamak için disposable yerel hesap oluşturulduktan sonra alınmış profil sayfası."),sourceNote:"Captured from the running local Docker stack on 2026-04-09 after disposable signup."},{type:"diagram",src:"./assets/transcendence/transcendence-system.svg",alt:e("ft_transcendence system diagram","ft_transcendence sistem diyagramı"),caption:e("Product map across Fastify services, SQLite persistence, realtime routes, and browser-side page classes.","Fastify servisleri, SQLite kalıcılığı, gerçek zamanlı route'lar ve tarayıcı taraflı page sınıfları arasındaki ürün haritası."),sourceNote:"Generated from README and verified source structure."}],features:[{title:e("Multiple game modes","Çoklu oyun modları"),description:e("Single-player, local 1v1, classic multiplayer, 2v2, and tournament flows coexist inside one interface model.","Single-player, local 1v1, classic multiplayer, 2v2 ve turnuva akışlarının tamamı tek bir arayüz modeli içinde birlikte çalışıyor.")},{title:e("Account and security layer","Hesap ve güvenlik katmanı"),description:e("JWT cookies, Google OAuth hooks, password flows, and 2FA routes push the project beyond a demo game.","JWT cookie'leri, Google OAuth akışları, şifre süreçleri ve 2FA route'ları projeyi demo oyunun ötesine taşıyor.")},{title:e("Social product features","Sosyal ürün özellikleri"),description:e("Friends, blocked users, user search, chat rooms, match history, and tournament history are treated as first-class product surfaces.","Arkadaşlar, engellenen kullanıcılar, kullanıcı arama, chat odaları, maç geçmişi ve turnuva geçmişi birinci sınıf ürün yüzeyleri olarak ele alınıyor.")},{title:e("Realtime state handling","Gerçek zamanlı durum yönetimi"),description:e("WebSocket-backed game and tournament state is handled alongside standard REST account and data routes.","WebSocket destekli oyun ve turnuva durumu, klasik REST hesap ve veri route'larıyla birlikte yönetiliyor.")}],workflow:[{title:e("Bootstrap through Docker","Docker ile bootstrap et"),description:e("The stack is designed to build and run through Docker Compose with a combined startup script.","Stack, Docker Compose ve birleşik başlangıç script'i ile build edilip çalışmak üzere tasarlanmış.")},{title:e("Authenticate or join as guest","Kimlik doğrula ya da guest olarak gir"),description:e("Some paths require full auth while local and guest-oriented gameplay surfaces remain easier to enter.","Bazı akışlar tam auth isterken local ve guest odaklı gameplay yüzeyleri daha kolay girilebilir kalıyor.")},{title:e("Move into realtime sessions","Gerçek zamanlı oturumlara geç"),description:e("Game rooms and tournament flows open WebSocket channels that drive browser-side rendering and state transitions.","Oyun odaları ve turnuva akışlarında tarayıcı taraflı render ve durum geçişlerini süren WebSocket kanalları açılıyor.")},{title:e("Persist player history","Oyuncu geçmişini kalıcı hale getir"),description:e("Match results, friendships, tournament history, and profile stats are stored into SQLite-backed product state.","Maç sonuçları, arkadaşlıklar, turnuva geçmişi ve profil istatistikleri SQLite tabanlı ürün durumuna yazılıyor.")}],architecture:[{title:e("Backend service layer","Backend servis katmanı"),body:d(["Fastify handles auth, user, chat, game, and admin routes while also registering WebSocket endpoints.","SQLite keeps the product state local and portable for a 42-style team project workflow."],["Fastify auth, user, chat, game ve admin route'larını yönetirken WebSocket endpoint'lerini de kaydediyor.","SQLite ürün durumunu 42 tarzı takım projesi akışı için yerel ve taşınabilir tutuyor."])},{title:e("Frontend page model","Frontend sayfa modeli"),body:d(["The frontend is a TypeScript SPA without React. Page classes render DOM directly and coordinate navigation through global state.","That approach keeps the project close to systems-style explicit control rather than framework-heavy abstraction."],["Frontend React kullanmayan bir TypeScript SPA. Page sınıfları DOM'u doğrudan render ediyor ve gezinmeyi global state ile koordine ediyor.","Bu yaklaşım projeyi framework ağır soyutlamalar yerine sistem programlamaya daha yakın açık kontrol alanında tutuyor."])},{title:e("Gameplay and product shell","Gameplay ve ürün kabuğu"),body:d(["Local gameplay, multiplayer canvases, profile pages, chat, and tournaments all live under one visual system.","It is effectively a game product platform, not only a game loop implementation."],["Local gameplay, multiplayer canvas'lar, profil sayfaları, chat ve turnuvalar aynı görsel sistem altında yaşıyor.","Yani yalnızca bir oyun döngüsü implementasyonu değil, bir oyun ürün platformu."])}],evidence:d(["The repository contains dedicated pages for login, signup, profile, friends, blocked users, chat, match history, and tournaments.","Backend routes include auth, user, chat, game, admin, and 2FA surfaces.","The current local database exists but is empty, so richer profile capture requires signup or seeded data."],["Repo login, signup, profil, arkadaşlar, engellenenler, chat, maç geçmişi ve turnuvalar için ayrı sayfalar içeriyor.","Backend route'ları auth, user, chat, game, admin ve 2FA yüzeylerini kapsıyor.","Mevcut yerel veritabanı var ama boş; bu nedenle daha zengin profil capture için signup veya seed veri gerekiyor."])}],g=b.reduce((a,r)=>(a[r.slug]=r,a),{}),A=[{title:"webserv",year:"2026",stack:["C++98","poll()","CGI","Sockets"],href:"https://github.com/phinn12/webserv",summary:e("An nginx-style HTTP server with manual socket handling, poll-driven concurrency, CGI, uploads, redirects, and config parsing.","Manuel socket yönetimi, poll tabanlı eşzamanlılık, CGI, upload, redirect ve config parsing içeren nginx benzeri bir HTTP server."),terminalLabel:e("verified run","doğrulanmış çalışma"),terminalLines:["$ make","$ ./webserv config.conf","listen 127.0.0.1:4444","$ curl http://127.0.0.1:4444/","<html>sample page served</html>"]},{title:"minishell",year:"2026",stack:["C","Readline","Pipes","Redirections"],href:"https://github.com/phinn12/minishell",summary:e("A shell implementation with parsing, environment handling, pipelines, redirections, and builtin execution.","Parsing, environment yönetimi, pipe, redirection ve builtin execution içeren bir shell implementasyonu."),terminalLabel:e("current state","mevcut durum"),terminalLines:["readline()","  -> parser","  -> redirects","  -> executor","  -> builtins / execve"]},{title:"SO_LONG",year:"2026",stack:["C","MiniLibX","Flood fill","Tile maps"],href:"https://github.com/phinn12/SO_LONG",summary:e("A small 2D game with map validation, reachability checks, collectible rules, and custom sprite-based rendering.","Map validation, erişebilirlik kontrolü, collectible kuralları ve custom sprite render içeren küçük bir 2D oyun."),media:{src:"./assets/archive/so-long-demo.gif",alt:e("SO_LONG preview","SO_LONG önizleme")},terminalLabel:e("runtime demo","çalışma demosu"),terminalLines:["./so_long maps/map.ber","W A S D -> move","collect all C","reach E to finish"]},{title:"push_swap",year:"2026",stack:["C","Sorting","Median partition","Stack ops"],href:"https://github.com/phinn12/push_swap",summary:e("A constrained sorting engine that emits only allowed stack operations while partitioning around medians for larger inputs.","Büyük girdilerde median etrafında partition yapan ve yalnız izinli stack operasyonlarını üreten kısıtlı bir sorting motoru."),terminalLabel:e("example output","örnek çıktı"),terminalLines:["$ ./push_swap 2 1 3","sa",'$ ./push_swap "3 2 5 1 4"',"pb","ra"]},{title:"Libft",year:"2026",stack:["C","Static library","String utils","Memory utils"],href:"https://github.com/phinn12/Libft",summary:e("A custom standard-library subset that became the base dependency for later systems projects.","Daha sonraki sistem projeleri için temel bağımlılık haline gelen custom bir standart kütüphane alt kümesi."),terminalLabel:e("library surface","kütüphane yüzeyi"),terminalLines:["ft_memcpy","ft_split","ft_strjoin","ft_itoa","libft.a"]},{title:"get_next_line",year:"2026",stack:["C","Static buffers","File descriptors"],href:"https://github.com/phinn12/get_next_line",summary:e("A line-by-line reader that preserves unread remainder across calls and supports multi-FD bonus behavior.","Çağrılar arasında okunmayan parçayı koruyan ve bonus tarafında çoklu FD davranışı destekleyen satır satır okuyucu."),terminalLabel:e("usage pattern","kullanım deseni"),terminalLines:["while ((line = get_next_line(fd)) != NULL) {",'  printf("%s", line);',"  free(line);","}"]},{title:"ft_printf",year:"2026",stack:["C","Variadic args","Formatting"],href:"https://github.com/phinn12/ft_printf",summary:e("A custom printf implementation covering the mandatory conversion set and packaged as a static library.","Zorunlu conversion set'ini kapsayan ve static library olarak paketlenmiş custom printf implementasyonu."),terminalLabel:e("supported conversions","desteklenen dönüşümler"),terminalLines:["%c %s %p","%d %i %u","%x %X %%","libftprintf.a"]}],f=document.getElementById("app"),m=document.body.dataset.page??"home",S="ibkocak-portfolio-locale",L=()=>{const a=window.localStorage.getItem(S);return a==="tr"||a==="en"?a:window.navigator.language.toLowerCase().startsWith("tr")?"tr":"en"};let t=L();const i=(a,r)=>a[r],h=a=>a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),w=()=>{if(m==="home")return t==="tr"?"Ibrahim Kocak | Sistem ve Ürün Mühendisliği":"Ibrahim Kocak | Systems & Product Engineering";const a=g[m];return t==="tr"?`${a.title} | Ibrahim Kocak`:`${a.title} | Ibrahim Kocak`},D=()=>i(m==="home"?n.heroSummary:g[m].summary,t),R=()=>{const a=s.siteUrl.replace(/\/$/,"");if(m==="home")return`${a}${s.socialCard.slice(1)}`;const r=g[m].gallery[0],o=r.type==="video"?r.poster??r.src:r.src;return`${a}${o.slice(1)}`},M=()=>{if(m==="home")return t==="tr"?"Ibrahim Kocak portföy sosyal kartı":"Ibrahim Kocak portfolio social card";const a=g[m].gallery[0];return i(a.alt,t)},$=()=>{switch(m){case"home":return`${s.siteUrl}/`;case"nexusroute":return`${s.siteUrl}/nexusroute.html`;case"stokchu":return`${s.siteUrl}/stokchu.html`;default:return`${s.siteUrl}/ft-transcendence.html`}},k=(a,r)=>{const o=document.head.querySelector(a);o&&(o.content=r)},N=()=>{document.documentElement.lang=t,document.title=w();const a=D(),r=R(),o=M(),u=w();k('meta[name="description"]',a),k('meta[property="og:title"]',u),k('meta[property="og:description"]',a),k('meta[property="og:url"]',$()),k('meta[property="og:image"]',r),k('meta[property="og:image:alt"]',o),k('meta[name="twitter:title"]',u),k('meta[name="twitter:description"]',a),k('meta[name="twitter:image"]',r),k('meta[name="twitter:image:alt"]',o);const l=document.head.querySelector('link[rel="canonical"]');l&&(l.href=$())},y=(a="")=>{const r=m==="home"?"index.html":"./index.html";return a?`${r}#${a}`:r},I=a=>{switch(a){case"nexusroute":return m==="home"?"./nexusroute.html":"nexusroute.html";case"stokchu":return m==="home"?"./stokchu.html":"stokchu.html";default:return m==="home"?"./ft-transcendence.html":"ft-transcendence.html"}},O=()=>`
  <div class="locale-toggle" aria-label="Locale switcher">
    <button class="locale-pill ${t==="tr"?"is-active":""}" data-locale="tr" aria-pressed="${t==="tr"}">TR</button>
    <button class="locale-pill ${t==="en"?"is-active":""}" data-locale="en" aria-pressed="${t==="en"}">EN</button>
  </div>
`,z=(a,r)=>{const o=a.type==="video"?a.poster??a.src:a.src,u=a.type==="video"?"Video":a.type==="diagram"?t==="tr"?"Diyagram":"Diagram":null;return`
    <div class="${r}">
      <img src="${o}" alt="${i(a.alt,t)}" loading="lazy" />
      ${u?`<span class="preview-badge">${u}</span>`:""}
    </div>
  `},G=()=>`
  <a class="skip-link" href="#main-content">${t==="tr"?"Ana içeriğe geç":"Skip to main content"}</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="${y()}">
        <span class="brand-avatar" aria-hidden="true">
          <img src="./assets/profile/ibrahim-kocak-portrait.jpeg" alt="" />
        </span>
        <span>
          <strong>${s.name}</strong>
          <span>@${s.handle}</span>
        </span>
      </a>
      <nav class="site-nav" aria-label="Primary">
        <a href="${y("featured-work")}">${i(n.nav.work,t)}</a>
        <a href="${y("archive")}">${i(n.nav.archive,t)}</a>
        <a href="${y("cv")}">${i(n.nav.cv,t)}</a>
        <a href="${y("contact")}">${i(n.nav.contact,t)}</a>
      </nav>
      ${O()}
    </div>
  </header>
`,F=()=>C.map(a=>`
        <article class="metric-card">
          <div class="metric-value">${i(a.value,t)}</div>
          <div class="metric-label">${i(a.label,t)}</div>
        </article>
      `).join(""),E=()=>x.map(a=>`
        <article class="timeline-card">
          <div class="timeline-period">${a.period}</div>
          <h3>${a.company}</h3>
          <p class="timeline-role">${i(a.role,t)}</p>
          <ul class="timeline-list">
            ${i(a.bullets,t).map(r=>`<li>${r}</li>`).join("")}
          </ul>
        </article>
      `).join(""),j=()=>P.map(a=>`
        <article class="skill-card">
          <h3>${i(a.title,t)}</h3>
          <div class="chip-wrap">
            ${a.items.map(r=>`<span class="chip">${h(r)}</span>`).join("")}
          </div>
        </article>
      `).join(""),_=a=>a.links.map(r=>{const o=["cta-button"];o.push(r.style==="ghost"?"is-ghost":r.style==="secondary"?"is-secondary":"is-primary");const u=r.external?' rel="noreferrer noopener"':"",l=r.external?' target="_blank"':"",p=r.href==="#top"?"#":r.href;return`<a class="${o.join(" ")}" href="${p}"${l}${u}>${i(r.label,t)}</a>`}).join(""),H=()=>b.map(a=>`
        <article class="signal-card">
          <span>${a.title}</span>
          <strong>${i(a.tag,t)}</strong>
          <p>${i(a.status,t)}</p>
        </article>
      `).join(""),B=()=>b.map(a=>`
        <article class="feature-card">
          ${z(a.gallery[0],"feature-preview")}
          <div class="feature-card-body">
            <div class="feature-card-top">
              <span class="eyebrow">${i(a.tag,t)}</span>
              <span class="card-year">${a.year}</span>
            </div>
            <h3>${a.title}</h3>
            <p class="feature-summary">${i(a.summary,t)}</p>
            <p class="feature-impact">${i(a.impact,t)}</p>
            <div class="chip-wrap">
              ${a.stack.slice(0,6).map(r=>`<span class="chip">${h(r)}</span>`).join("")}
            </div>
            <a class="feature-link" href="${I(a.slug)}">${t==="tr"?"Case study aç":"Open case study"}</a>
          </div>
        </article>
      `).join(""),V=a=>a.media?`
      <div class="archive-media">
        <img src="${a.media.src}" alt="${i(a.media.alt,t)}" loading="lazy" />
      </div>
    `:`
    <div class="terminal-visual">
      <div class="terminal-label">${i(a.terminalLabel,t)}</div>
      <pre>${a.terminalLines.map(h).join(`
`)}</pre>
    </div>
  `,W=()=>A.map(a=>`
        <article class="archive-card">
          ${V(a)}
          <div class="archive-copy">
            <div class="feature-card-top">
              <span class="eyebrow">${h(a.stack[0])}</span>
              <span class="card-year">${a.year}</span>
            </div>
            <h3>${a.title}</h3>
            <p>${i(a.summary,t)}</p>
            <div class="chip-wrap">
              ${a.stack.map(r=>`<span class="chip">${h(r)}</span>`).join("")}
            </div>
            <a class="feature-link" href="${a.href}" target="_blank" rel="noreferrer noopener">GitHub</a>
          </div>
        </article>
      `).join(""),Q=()=>{const a=t==="tr"?["42 İstanbul'da Common Core tamamlandı, RNCP süreci devam ediyor","C / C++ / Unix / networking odaklı güçlü sistem temeli","Backend sistemleri, rota optimizasyonu ve operasyonel ürün geliştirme","Pazaryeri ve online satış operasyon deneyimi"]:["42 Istanbul Common Core completed, RNCP phase in progress","Strong C / C++ / Unix / networking systems background","Backend systems, route optimization, and operational product delivery","Marketplace and online sales operations experience"];return`
    <div class="cv-grid">
      <div class="cv-preview">
        <img src="./assets/cv/cv-preview.png" alt="CV preview" loading="lazy" />
      </div>
      <div class="cv-copy">
        <p>${i(n.cvBody,t)}</p>
        <ul class="timeline-list">
          ${a.map(r=>`<li>${r}</li>`).join("")}
        </ul>
        <div class="button-row">
          <a class="cta-button is-primary" href="${s.cv}" download>${t==="tr"?"CV indir":"Download CV"}</a>
          <a class="cta-button is-secondary" href="${s.cvView}" target="_blank" rel="noreferrer noopener">${t==="tr"?"Drive'da aç":"Open on Drive"}</a>
          <a class="cta-button is-secondary" href="${s.github}" target="_blank" rel="noreferrer noopener">GitHub</a>
          <a class="cta-button is-ghost" href="${s.linkedin}" target="_blank" rel="noreferrer noopener">LinkedIn</a>
        </div>
      </div>
    </div>
  `},U=()=>{const r=`
      <a class="contact-card" href="${s.linkedin}" target="_blank" rel="noreferrer noopener">
        <span class="contact-label">LinkedIn</span>
        <strong>${t==="tr"?"Profil aç":"Open profile"}</strong>
      </a>
    `;return`
    <div class="contact-links">
      <a class="contact-card" href="mailto:${s.email}">
        <span class="contact-label">Email</span>
        <strong>${s.email}</strong>
      </a>
      <a class="contact-card" href="${s.github}" target="_blank" rel="noreferrer noopener">
        <span class="contact-label">GitHub</span>
        <strong>@${s.handle}</strong>
      </a>
      ${r}
      <a class="contact-card" href="${s.cvView}" target="_blank" rel="noreferrer noopener">
        <span class="contact-label">CV</span>
        <strong>${t==="tr"?"Drive'da aç":"Open on Drive"}</strong>
      </a>
    </div>
  `},K=()=>`
  <main id="main-content" class="site-main">
    <section class="hero-section">
      <div class="shell hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">${i(n.heroEyebrow,t)}</span>
          <h1>${i(n.heroTitle,t)}</h1>
          <p class="hero-summary">${i(n.heroSummary,t)}</p>
          <div class="button-row">
            <a class="cta-button is-primary" href="#featured-work">${i(n.heroCtaPrimary,t)}</a>
            <a class="cta-button is-secondary" href="${s.cv}" download>${i(n.heroCtaSecondary,t)}</a>
            <a class="cta-button is-ghost" href="#contact">${i(n.heroCtaGhost,t)}</a>
          </div>
          <div class="hero-signal-grid">
            ${H()}
          </div>
        </div>
        <aside class="hero-aside route-grid">
          <div class="portrait-card">
            <div class="portrait-frame">
              <img src="./assets/profile/ibrahim-kocak-portrait.jpeg" alt="${s.name}" loading="eager" />
            </div>
            <div class="portrait-copy">
              <span>${t==="tr"?"42 İstanbul":"42 Istanbul"} / @${s.handle}</span>
              <strong>${t==="tr"?"Backend, sistemler ve operasyonel ürün akışlarına odaklanıyorum.":"Focused on backend, systems, and operational product flows."}</strong>
            </div>
          </div>
          <div class="hero-info-grid">
            <div class="hero-badge">
              <span>${t==="tr"?"Konum":"Location"}</span>
              <strong>${i(s.location,t)}</strong>
            </div>
            <div class="hero-badge">
              <span>GitHub</span>
              <strong>@${s.handle}</strong>
            </div>
            <div class="hero-badge">
              <span>${t==="tr"?"Odak":"Focus"}</span>
              <strong>${t==="tr"?"Sistemler + operasyon ürünleri":"Systems + operational products"}</strong>
            </div>
          </div>
          <div class="metrics-grid compact">
            ${F()}
          </div>
        </aside>
      </div>
    </section>

    <section id="about" class="section shell split-section">
      <div>
        <span class="section-kicker">${i(n.aboutTitle,t)}</span>
        <h2>${i(n.aboutTitle,t)}</h2>
      </div>
      <div class="long-copy">
        <p>${i(n.aboutIntro,t)}</p>
        ${i(n.aboutBody,t).map(a=>`<p>${a}</p>`).join("")}
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell section-grid">
        <div>
          <span class="section-kicker">${i(n.experienceTitle,t)}</span>
          <h2>${i(n.experienceTitle,t)}</h2>
          <div class="timeline-grid">
            ${E()}
          </div>
        </div>
        <div>
          <span class="section-kicker">${i(n.skillsTitle,t)}</span>
          <h2>${i(n.skillsTitle,t)}</h2>
          <div class="skills-grid">
            ${j()}
          </div>
        </div>
      </div>
    </section>

    <section id="featured-work" class="section shell">
      <span class="section-kicker">${i(n.featuredTitle,t)}</span>
      <h2>${i(n.featuredTitle,t)}</h2>
      <div class="featured-grid">
        ${B()}
      </div>
    </section>

    <section id="archive" class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${i(n.archiveTitle,t)}</span>
        <h2>${i(n.archiveTitle,t)}</h2>
        <p class="section-intro">${i(n.archiveIntro,t)}</p>
        <div class="archive-grid">
          ${W()}
        </div>
      </div>
    </section>

    <section id="cv" class="section shell">
      <span class="section-kicker">${i(n.cvTitle,t)}</span>
      <h2>${i(n.cvTitle,t)}</h2>
      ${Q()}
    </section>

    <section id="contact" class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${i(n.contactTitle,t)}</span>
        <h2>${i(n.contactTitle,t)}</h2>
        <p class="section-intro">${i(n.contactBody,t)}</p>
        ${U()}
      </div>
    </section>
  </main>
`,q=a=>`
    <article class="gallery-card">
      ${a.type==="video"?`
        <div class="gallery-media ${a.masked?"is-masked":""}">
          <video controls playsinline preload="metadata" poster="${a.poster??""}">
            <source src="${a.src}" type="${a.mimeType??"video/mp4"}" />
            ${t==="tr"?"Tarayıcınız video etiketini desteklemiyor.":"Your browser does not support the video tag."}
          </video>
          ${a.masked?'<div class="media-mask" aria-hidden="true"></div>':""}
        </div>
      `:`
        <div class="gallery-media ${a.masked?"is-masked":""}">
          <img src="${a.src}" alt="${i(a.alt,t)}" loading="lazy" />
          ${a.masked?'<div class="media-mask" aria-hidden="true"></div>':""}
        </div>
      `}
      <div class="gallery-copy">
        <strong>${i(a.caption,t)}</strong>
        <span>${a.sourceNote}</span>
      </div>
    </article>
  `,Y=a=>a.map(r=>`
        <article class="body-card">
          <h3>${i(r.title,t)}</h3>
          ${i(r.body,t).map(o=>`<p>${o}</p>`).join("")}
        </article>
      `).join(""),J=a=>`
  <main id="main-content" class="site-main">
    <section class="project-hero">
      <div class="shell project-hero-grid">
        <div class="project-copy">
          <a class="back-link" href="${y("featured-work")}">${t==="tr"?"Ana sayfaya dön":"Back to home"}</a>
          <span class="eyebrow">${i(a.tag,t)}</span>
          <h1>${a.title}</h1>
          <p class="hero-summary">${i(a.summary,t)}</p>
          <p class="project-impact">${i(a.impact,t)}</p>
          <div class="button-row">
            ${_(a)}
          </div>
        </div>
        <aside class="project-sidebar route-grid">
          <div class="project-lead">
            ${z(a.gallery[0],"project-lead-media")}
          </div>
          <div class="side-block">
            <span>${t==="tr"?"Rol":"Role"}</span>
            <strong>${i(a.role,t)}</strong>
          </div>
          <div class="side-block">
            <span>${t==="tr"?"Durum":"Status"}</span>
            <strong>${i(a.status,t)}</strong>
          </div>
          <div class="side-block">
            <span>${t==="tr"?"Gizlilik":"Privacy"}</span>
            <strong>${a.privacyMode==="public"?"Public":t==="tr"?"Private / anonimleştirilmiş":"Private / anonymized"}</strong>
          </div>
          <div class="metrics-grid compact">
            ${a.metrics.map(r=>`
                  <article class="metric-card">
                    <div class="metric-value">${i(r.value,t)}</div>
                    <div class="metric-label">${i(r.label,t)}</div>
                  </article>
                `).join("")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section shell">
      <div class="split-section">
        <div>
          <span class="section-kicker">${t==="tr"?"Odak":"Focus"}</span>
          <h2>${t==="tr"?"Ne çözdüm?":"What did I solve?"}</h2>
        </div>
        <div class="long-copy">
          <p>${i(a.impact,t)}</p>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${t==="tr"?"Galeri":"Gallery"}</span>
        <h2>${t==="tr"?"Doğrulanmış görseller":"Verified visuals"}</h2>
        <div class="gallery-grid">
          ${a.gallery.map(q).join("")}
        </div>
      </div>
    </section>

    <section class="section shell">
      <div class="project-layout">
        <div>
          <span class="section-kicker">${t==="tr"?"Özellikler":"Capabilities"}</span>
          <h2>${t==="tr"?"Temel yetenekler":"Key capabilities"}</h2>
          <div class="body-grid">
            ${a.features.map(r=>`
                  <article class="body-card">
                    <h3>${i(r.title,t)}</h3>
                    <p>${i(r.description,t)}</p>
                  </article>
                `).join("")}
          </div>
        </div>
        <aside class="stack-panel">
          <span class="section-kicker">Stack</span>
          <h3>${t==="tr"?"Teknoloji seti":"Technology set"}</h3>
          <div class="chip-wrap">
            ${a.stack.map(r=>`<span class="chip">${h(r)}</span>`).join("")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${t==="tr"?"İş akışı":"Workflow"}</span>
        <h2>${t==="tr"?"Nasıl işliyor?":"How it works"}</h2>
        <div class="workflow-grid">
          ${a.workflow.map((r,o)=>`
                <article class="workflow-card">
                  <span class="workflow-step">0${o+1}</span>
                  <h3>${i(r.title,t)}</h3>
                  <p>${i(r.description,t)}</p>
                </article>
              `).join("")}
        </div>
      </div>
    </section>

    <section class="section shell">
      <span class="section-kicker">${t==="tr"?"Mimari":"Architecture"}</span>
      <h2>${t==="tr"?"Sistem düzeni":"System layout"}</h2>
      <div class="body-grid">
        ${Y(a.architecture)}
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${t==="tr"?"Kanıtlar":"Evidence"}</span>
        <h2>${t==="tr"?"Doğrulanmış notlar":"Verified notes"}</h2>
        <ul class="timeline-list">
          ${i(a.evidence,t).map(r=>`<li>${r}</li>`).join("")}
        </ul>
      </div>
    </section>
  </main>
`,X=()=>`
  <footer class="site-footer">
    <div class="shell footer-inner">
      <p>${i(n.footer,t)}</p>
      <a href="${s.github}" target="_blank" rel="noreferrer noopener">@${s.handle}</a>
    </div>
  </footer>
`,Z=()=>{document.querySelectorAll("[data-locale]").forEach(a=>{a.addEventListener("click",()=>{const r=a.dataset.locale;(r==="tr"||r==="en")&&(t=r,window.localStorage.setItem(S,t),T())})})},T=()=>{if(!f)return;N();const a=m==="home"?K():J(g[m]);f.innerHTML=`
    <div class="site-shell">
      ${G()}
      ${a}
      ${X()}
    </div>
  `,Z()};T();
