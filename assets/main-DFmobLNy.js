(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))p(l);new MutationObserver(l=>{for(const m of l)if(m.type==="childList")for(const v of m.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&p(v)}).observe(document,{childList:!0,subtree:!0});function o(l){const m={};return l.integrity&&(m.integrity=l.integrity),l.referrerPolicy&&(m.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?m.credentials="include":l.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function p(l){if(l.ep)return;l.ep=!0;const m=o(l);fetch(l.href,m)}})();const e=(a,t)=>({en:a,tr:t}),d=(a,t)=>({en:a,tr:t}),c=(a,t,o,p)=>({value:e(a,t),label:e(o,p)}),n={name:"Ibrahim Kocak",handle:"phinn12",siteUrl:"https://phinn12.github.io",location:e("Istanbul, Turkey","Istanbul, Turkiye"),email:"phinn121@gmail.com",github:"https://github.com/phinn12",linkedin:"https://www.linkedin.com/in/ibrahim-kocak42/",cv:"./assets/cv/ibrahim-kocak-cv.pdf",socialCard:"./assets/brand/portfolio-social-card.png"},s={nav:{work:e("Featured Work","One Cikan Isler"),archive:e("Archive","Arsiv"),cv:e("CV","Ozgecmis"),contact:e("Contact","Iletisim")},heroEyebrow:e("Systems, routing, realtime products","Sistemler, rota optimizasyonu, gercek zamanli urunler"),heroTitle:e("I design practical software from low-level systems up to operational products.","Dusuk seviye sistemlerden operasyonel urunlere kadar pratik yazilimlar tasarliyorum."),heroSummary:e("I am a 42 Istanbul software engineering student focused on C/C++, backend architecture, realtime game systems, route optimization, and cross-platform product delivery.","42 Istanbul yazilim ogrencisiyim. C/C++, backend mimarisi, gercek zamanli oyun sistemleri, rota optimizasyonu ve cok platformlu urun gelistirme alanlarina odaklaniyorum."),heroCtaPrimary:e("View Featured Work","One Cikan Projeleri Incele"),heroCtaSecondary:e("Download CV","CV Indir"),heroCtaGhost:e("Jump to Contact","Iletisime Git"),aboutTitle:e("About","Hakkimda"),aboutIntro:e("My work sits at the point where system constraints meet product behavior. I care about reliability, low-level correctness, and interfaces that help real users finish concrete tasks faster.","Calismalarim sistem kisitlari ile urun davranisinin kesisiminde duruyor. Guvenilirlik, dusuk seviye dogruluk ve gercek kullanicilarin somut isleri daha hizli bitirmesini saglayan arayuzler benim icin temel konu."),aboutBody:d(["The strongest thread in my portfolio is operational software: routing systems, inventory flows, and multiplayer state handling.","Before switching fully into engineering, I worked in marketplace and online sales operations. That experience still shapes how I define product scope and tradeoffs.","At 42 Istanbul I have been building in C, C++, Unix, networking, algorithms, and concurrent systems while pushing newer full-stack work into TypeScript, Python, Java, Electron, and React Native."],["Portfoyomdeki en guclu hat operasyonel yazilimlar: rota sistemleri, stok akisleri ve multiplayer durum yonetimi.","Muhendisliğe tam gecmeden once pazaryeri ve online satis operasyonlarinda calistim. Kapsam ve trade-off belirleme bicimimi hala bu deneyim etkiliyor.","42 Istanbul'da C, C++, Unix, ag programlama, algoritmalar ve eszamanli sistemler gelistirirken yeni urunlerimde TypeScript, Python, Java, Electron ve React Native kullaniyorum."]),experienceTitle:e("Experience","Deneyim"),skillsTitle:e("42 / Skills","42 / Yetkinlikler"),featuredTitle:e("Featured Work","One Cikan Isler"),archiveTitle:e("42 Systems Archive","42 Sistem Arsivi"),archiveIntro:e("Foundational projects where I built the low-level habits behind the newer product work.","Yeni urun islerinin arkasindaki dusuk seviye aliskanliklari kurdugum temel projeler."),cvTitle:e("CV Snapshot","CV Ozeti"),cvBody:e("This portfolio expands the same throughline visible in my CV: systems programming, operational product thinking, and a bias toward shipping practical software.","Bu portfoy, CV'mde de gorunen ayni cizgiyi genisletiyor: sistem programlama, operasyonel urun dusuncesi ve kullanisli yazilim gonderme odagi."),contactTitle:e("Contact","Iletisim"),contactBody:e("I am interested in backend, systems, platform, and product engineering work where implementation quality matters.","Implementasyon kalitesinin belirleyici oldugu backend, sistem, platform ve urun muhendisligi isleriyle ilgileniyorum."),footer:e("Built as a static GitHub Pages portfolio with typed content and normalized local media assets.","Typed icerik katmani ve normalize edilmis yerel medya varliklari ile GitHub Pages icin statik olarak olusturuldu.")},T=[c("3 case studies","3 case study","Featured projects","One cikan proje"),c("57%","%57","42 Common Core progress","42 Common Core ilerleme"),c("2+ years","2+ yil","C and low-level development","C ve dusuk seviye gelistirme"),c("Desktop + Mobile + Backend","Desktop + Mobile + Backend","Cross-platform delivery","Cok platformlu teslim")],x=[{period:"2021 - 2023",company:"Resanay Accessory / Trendyol Marketplace",role:e("Social Media & Marketplace Applications Manager","Sosyal Medya ve Pazaryeri Uygulamalari Yoneticisi"),bullets:d(["Managed product listings, customer communication, and campaign performance.","Worked inside live marketplace constraints rather than only technical abstractions."],["Urun listeleme, musteri iletisimleri ve kampanya performanslarini yonettim.","Sadece teknik soyutlamalarla degil, canli pazaryeri kisitlariyla calistim."])},{period:"2019 - 2021",company:"Noyipa LTD. STI.",role:e("Online Sales Manager","Online Satis Yoneticisi"),bullets:d(["Oversaw online sales operations, customer coordination, and logistics handling.","Built the operational perspective that later fed directly into routing and inventory products."],["Online satis operasyonlari, musteri koordinasyonu ve lojistik sureclerini yonettim.","Daha sonra rota ve stok urunlerine tasinan operasyonel bakis acisini bu donemde kazandim."])}],P=[{title:e("Systems Programming","Sistem Programlama"),items:["C","C++","Unix","Memory management","Multithreading","Data structures"]},{title:e("Product Engineering","Urun Muhendisligi"),items:["TypeScript","Python","Java","Fastify","Spring Boot","SQLite","PostgreSQL"]},{title:e("Client Platforms","Istemci Platformlari"),items:["Vite","Electron","React","React Native","Expo","WebSockets","QR flows"]},{title:e("Operations & Delivery","Operasyon ve Teslim"),items:["Docker","Nginx","Route planning","API design","Inventory flows","Realtime UX"]}],b=[{slug:"nexusroute",title:"NexusRoute",year:"2026",featured:!0,privacyMode:"public",tag:e("Cargo route planning platform","Kargo rota planlama platformu"),summary:e("A delivery route planning product that normalizes messy address files, preserves depot logic, computes practical routes, and emits operator-ready maps and artifacts.","Dagitim merkezli adres dosyalarini normalize eden, merkez mantigini koruyan, pratik rotalar hesaplayan ve operator kullanimi icin harita ile ciktilar ureteren bir teslimat rota platformu."),impact:e("Turns spreadsheet-style logistics input into a repeatable planning workflow with provider fallback, vehicle guidance, Google navigation links, and AI-assisted constraint extraction.","Tablo benzeri lojistik girdisini provider fallback, arac rehberligi, Google navigasyon linkleri ve yapay zeka destekli constraint cikarma ile tekrar edilebilir bir planlama akisina ceviriyor."),role:e("Product design, routing architecture, backend integration","Urun tasarimi, routing mimarisi, backend entegrasyonu"),status:e("Live on ibkocak.me","ibkocak.me uzerinde canli"),stack:["Python","Streamlit","FastAPI","OR-Tools","OSMnx","NetworkX","Folium","Google Maps APIs","Gemini","Pytest"],links:[{label:e("Live deployment","Canli deployment"),href:"https://ibkocak.me",external:!0,style:"primary"},{label:e("GitHub repository","GitHub deposu"),href:"https://github.com/phinn12/NexusRoute",external:!0,style:"secondary"}],metrics:[c("3 routing modes","3 routing modu","Provider strategy","Provider stratejisi"),c("Multi-depot","Cok merkezli","Operational scope","Operasyon kapsami"),c("HTML + JSON artifacts","HTML + JSON ciktilar","Output layer","Cikti katmani"),c("AI-assisted notes","AI destekli notlar","Copilot support","Copilot destegi")],gallery:[{type:"image",src:"./assets/nexusroute/nexusroute-route-map-clean.png",alt:e("NexusRoute overview route artifact","NexusRoute genel rota artifact'i"),caption:e("A real generated overview artifact showing clustered stops, center grouping, and route geometry after the optimization pass.","Optimizasyon gecisinden sonra clustered duraklari, merkez gruplanmasini ve rota geometrisini gosteren gercek bir overview artifact'i."),sourceNote:"Captured from a generated local route artifact on 2026-04-09."},{type:"image",src:"./assets/nexusroute/nexusroute-vehicle-map-clean.png",alt:e("NexusRoute vehicle route map","NexusRoute arac rota haritasi"),caption:e("Vehicle-level HTML map artifact used for dispatch review, route checks, and per-vehicle coordination.","Dispatch incelemesi, rota kontrolu ve arac bazli koordinasyon icin kullanilan arac seviyesinde HTML harita artifact'i."),sourceNote:"Captured from a generated local vehicle map artifact on 2026-04-09."},{type:"image",src:"./assets/nexusroute/nexusroute-live-site.png",alt:e("Live NexusRoute deployment screenshot","Canli NexusRoute deployment ekran goruntusu"),caption:e("Current live deployment at ibkocak.me showing the upload and operations entry surface.","ibkocak.me uzerindeki guncel canli deployment'in yukleme ve operasyon giris yuzeyi."),sourceNote:"Captured from the live deployment on 2026-04-09."},{type:"diagram",src:"./assets/nexusroute/nexusroute-system.svg",alt:e("NexusRoute system diagram","NexusRoute sistem diyagrami"),caption:e("Repo-backed system view: Streamlit UI, FastAPI job layer, provider adapters, and artifact generation.","Repo temelli sistem gorunumu: Streamlit arayuzu, FastAPI job katmani, provider adapterlari ve artifact uretimi."),sourceNote:"Generated from repository structure and README verified on 2026-04-09."},{type:"diagram",src:"./assets/nexusroute/nexusroute-flow.svg",alt:e("NexusRoute workflow diagram","NexusRoute is akis diyagrami"),caption:e("Operational flow from uploaded address files to route maps, metrics, and vehicle-level outputs.","Yuklenen adres dosyalarindan rota haritalari, metrikler ve arac bazli ciktilara giden operasyonel akis."),sourceNote:"Generated from README workflow and live deployment behavior."},{type:"diagram",src:"./assets/nexusroute/nexusroute-artifacts.svg",alt:e("NexusRoute artifact layout","NexusRoute artifact duzeni"),caption:e("Artifacts produced per routing job: normalized data, route plan, metrics, and vehicle maps.","Her rota isi icin uretilen ciktilar: normalize veri, route plan, metrikler ve arac haritalari."),sourceNote:"Generated from README artifact contract."}],features:[{title:e("Normalization-first input handling","Normalization-first veri girisi"),description:e("Uploads accept multiple file types and collapse them into a consistent routing schema before optimization starts.","Yuklemeler farkli dosya tiplerini kabul ediyor ve optimizasyondan once bunlari tutarli bir routing semasina indiriyor.")},{title:e("Provider fallback strategy","Provider fallback stratejisi"),description:e("Routes can run with local optimization, Google-backed routing, or an automatic fallback path depending on environment and data quality.","Rotalar local optimizasyon, Google destekli routing veya ortama ve veri kalitesine gore otomatik fallback ile calisabiliyor.")},{title:e("Operator-ready artifacts","Operator hazir ciktilar"),description:e("The output is not only a score or matrix. It becomes maps, vehicle breakdowns, metrics, and Google navigation links operators can act on immediately.","Cikti sadece skor veya matrix degil. Harita, arac kirilimi, metrikler ve operatorun hemen kullanabilecegi Google navigasyon linklerine donusuyor.")},{title:e("Operational copilot layer","Operasyonel copilot katmani"),description:e("Gemini is used to extract constraints from notes and summarize warnings rather than replace the core solver.","Gemini, solver'in yerine gecmek icin degil, notlardan constraint cikarmak ve uyari ozetlemek icin kullaniliyor.")}],workflow:[{title:e("Upload and normalize","Yukle ve normalize et"),description:e("Address files arrive in inconsistent formats and are normalized into a common delivery schema.","Adres dosyalari tutarsiz formatlarda geliyor ve ortak bir teslimat semasina normalize ediliyor.")},{title:e("Preserve centers and size fleet","Merkezleri koru ve filoyu boyutlandir"),description:e("Stops stay center-aware while the system estimates minimum vehicle count and capacity guidance.","Duraklar merkez bilincini korurken sistem minimum arac sayisi ve kapasite rehberligi hesapliyor.")},{title:e("Select routing provider","Routing provider sec"),description:e("The operator chooses local, Google, or auto depending on cost, availability, and precision needs.","Operator maliyet, erisilebilirlik ve hassasiyet ihtiyacina gore local, Google veya auto secimini yapiyor.")},{title:e("Generate artifact set","Artifact set uret"),description:e("The job emits maps, route plans, metrics, and per-vehicle files that can be reviewed or shared.","Is, haritalar, route planlari, metrikler ve incelenip paylasilabilecek arac bazli dosyalar uretiyor.")}],architecture:[{title:e("Interface layer","Arayuz katmani"),body:d(["The live deployment is a Streamlit product UI focused on dispatchers and operational review.","The interface exposes upload, routing mode selection, center-aware vehicle setup, and artifact inspection."],["Canli deployment dispatcher ve operasyonel incelemeye odakli bir Streamlit urun arayuzu.","Arayuz yukleme, routing modu secimi, merkez bazli arac kurulumu ve artifact incelemesini aciyor."])},{title:e("Backend core","Backend cekirdegi"),body:d(["FastAPI exposes job-oriented endpoints while the routing logic stays reusable behind a provider abstraction.","The codebase includes setup scripts, health checks, systemd units, and Nginx examples, which signals deployment intent rather than a one-off script."],["FastAPI job odakli endpoint'ler acarken routing mantigi provider soyutlamasi arkasinda tekrar kullanilabilir kaliyor.","Kod tabani setup scriptleri, health check'ler, systemd unit'leri ve Nginx ornekleri iceriyor; bu da tek seferlik script yerine deployment niyeti oldugunu gosteriyor."])},{title:e("Optimization and artifact output","Optimizasyon ve artifact ciktilari"),body:d(["Local routing uses graph generation, cached distance logic, and OR-Tools-driven solving.","The result is serialized into JSON and HTML outputs that bridge engineering logic with field operations."],["Local routing, graph uretimi, cache'lenen mesafe mantigi ve OR-Tools tabanli cozum kullaniyor.","Sonuc, muhendislik mantigini saha operasyonlarina baglayan JSON ve HTML ciktilarina serilestiriliyor."])}],evidence:d(["README explicitly positions ibkocak.me as the primary deployment.","The repo contains FastAPI endpoints, provider modules, tests, and Linux deployment assets.","Artifact outputs include route plans, metrics, and vehicle-level HTML maps."],["README, ibkocak.me adresini ana deployment olarak acikca konumluyor.","Repo icinde FastAPI endpoint'leri, provider modulleri, testler ve Linux deployment varliklari bulunuyor.","Artifact ciktilari route plan, metrikler ve arac bazli HTML haritalari iceriyor."])},{slug:"stokchu",title:"Stokchu",year:"2026",featured:!0,privacyMode:"private-anonymized",tag:e("Cross-platform inventory operations system","Cok platformlu stok operasyon sistemi"),summary:e("A private inventory and sales system that links mobile scanning devices, a desktop operations console, and a Spring-based backend through QR enrollment and warehouse-aware flows.","Mobil tarama cihazlari, desktop operasyon paneli ve Spring tabanli backend'i QR enrollment ve depo bilincli akislarla baglayan private bir stok ve satis sistemi."),impact:e("The core idea is operational continuity: a device is paired from desktop, inventory moves through barcode flows on mobile, and transactions propagate into reporting, customers, and receipts.","Temel fikir operasyonel sureklilik: cihaz desktop'tan eslenir, mobilde barkod akislariyla stok hareket eder ve islemler raporlama, musteri ve receipt sureclerine tasinir."),role:e("Product architecture, mobile flows, desktop UX, backend domain modeling","Urun mimarisi, mobil akislar, desktop UX, backend domain modelleme"),status:e("Private project, customer brand hidden","Private proje, musteri markasi gizlendi"),stack:["Electron","React","TypeScript","Expo","React Native","Zustand","Spring Boot","PostgreSQL","WebSocket","MapStruct","OpenHTMLtoPDF"],links:[{label:e("Discuss the project","Projeyi konusalim"),href:"mailto:phinn121@gmail.com?subject=Stokchu%20case%20study",external:!0,style:"primary"}],metrics:[c("3 clients","3 istemci","Desktop, mobile, backend","Desktop, mobil, backend"),c("QR enrollment","QR enrollment","Device pairing","Cihaz eslestirme"),c("Warehouse-aware","Depo bilincli","Inventory model","Envanter modeli"),c("Receipt + mail","Receipt + mail","Transaction output","Islem ciktilari")],gallery:[{type:"video",src:"./assets/stokchu/stokchu-dashboard.mp4",poster:"./assets/stokchu/stokchu-dashboard-poster.png",mimeType:"video/mp4",alt:e("Anonymized Stokchu dashboard preview","Anonimlestirilmis Stokchu dashboard onizlemesi"),caption:e("Runtime dashboard capture from the desktop product. Customer branding is intentionally masked inside the portfolio presentation.","Desktop urunden alinmis canli dashboard goruntusu. Musteri markasi portfoy sunumunda bilincli olarak maskelendi."),sourceNote:"Captured from local product video supplied in the workspace.",masked:!0},{type:"diagram",src:"./assets/stokchu/stokchu-mobile-surface.svg",alt:e("Stokchu mobile screen board","Stokchu mobil ekran panosu"),caption:e("Verified mobile surface board covering enrollment, inventory, checkout, and transaction history flows derived from the local Expo source.","Yerel Expo kaynagindan dogrulanan enrollment, envanter, checkout ve islem gecmisi akislarini gosteren mobil yuzey panosu."),sourceNote:"Generated from verified local mobile screen implementations because no reusable mobile runtime capture existed in the repository."},{type:"diagram",src:"./assets/stokchu/stokchu-flow.svg",alt:e("Stokchu workflow diagram","Stokchu is akis diyagrami"),caption:e("How QR pairing, barcode flows, warehouse data, and receipts connect across the product.","QR eslestirme, barkod akisleri, depo verisi ve receipt sureclerinin urun boyunca nasil baglandigi."),sourceNote:"Generated from local desktop, mobile, and Spring backend source trees."},{type:"diagram",src:"./assets/stokchu/stokchu-architecture.svg",alt:e("Stokchu architecture diagram","Stokchu mimari diyagrami"),caption:e("System layout from Electron operations console to Expo mobile client and Spring data services.","Electron operasyon konsolundan Expo mobil istemciye ve Spring veri servislerine giden sistem duzeni."),sourceNote:"Generated from local repository structure and verified source modules."}],features:[{title:e("QR-based device enrollment","QR tabanli cihaz enrollment"),description:e("A mobile terminal is paired from the desktop product, then authorized into the correct backend and warehouse context.","Mobil terminal desktop urununden eslestirilip dogru backend ve depo baglamina aliniyor.")},{title:e("Barcode-first mobile workflow","Barcode-first mobil akis"),description:e("Inventory lookup, cart building, checkout, and product add flows are driven around scanning rather than menu-heavy navigation.","Envanter arama, sepet, checkout ve urun ekleme akislari menu agir gezinti yerine tarama etrafinda sekilleniyor.")},{title:e("Warehouse and customer domain model","Depo ve musteri domain modeli"),description:e("The backend models products, warehouses, customers, devices, and transactions as first-class operational entities.","Backend urun, depo, musteri, cihaz ve islemleri birinci sinif operasyonel varliklar olarak modelliyor.")},{title:e("Transaction receipts and reporting","Islem receipt'leri ve raporlama"),description:e("Completed sales can feed transaction histories, reporting views, and PDF/email receipt generation.","Tamamlanan satislar islem gecmisi, raporlama gorunumleri ve PDF/email receipt uretimine akiyor.")}],workflow:[{title:e("Create pairing session","Eslestirme oturumu olustur"),description:e("Desktop generates a QR code and enrollment token for a new device.","Desktop yeni bir cihaz icin QR kodu ve enrollment token uretir.")},{title:e("Authorize mobile terminal","Mobil terminali yetkilendir"),description:e("The mobile app scans the QR, resolves backend connection data, and completes warehouse assignment through WebSocket exchange.","Mobil uygulama QR'i okur, backend baglanti bilgisini cozer ve WebSocket degisimi ile depo atamasini tamamlar.")},{title:e("Operate inventory and sales","Stok ve satis operasyonunu yurut"),description:e("Products are located, adjusted, and sold through barcode-driven screens with customer-aware checkout.","Urunler barkod tabanli ekranlar uzerinden bulunur, ayarlanir ve musteri bilincli checkout ile satilir.")},{title:e("Persist and report","Kalici hale getir ve raporla"),description:e("Transactions flow into backend persistence, reporting screens, and optional receipt delivery.","Islemler backend kaliciligina, raporlama ekranlarina ve opsiyonel receipt gonderimine akar.")}],architecture:[{title:e("Desktop operations console","Desktop operasyon konsolu"),body:d(["The Electron app exposes reports, warehouses, customers, and device enrollment as an operations dashboard.","This is the coordination point where the desktop side hands a mobile terminal its first trusted session."],["Electron uygulamasi raporlar, depolar, musteriler ve cihaz enrollment'i operasyon dashboard'u olarak sunuyor.","Desktop tarafi mobil terminale ilk guvenilir oturumunu burada teslim ediyor."])},{title:e("Mobile terminal","Mobil terminal"),body:d(["The Expo client focuses on inventory, cart, transactions, product add, and enrollment flows with local state plus backend sync.","Navigation and store logic are optimized for handheld use, not for desktop-style multi-panel complexity."],["Expo istemcisi envanter, sepet, islemler, urun ekleme ve enrollment akislarina yerel state ve backend senkronu ile odaklaniyor.","Gezinme ve store mantigi desktop tipi cok panelli karmasiklik yerine elde kullanim icin optimize edildi."])},{title:e("Spring domain backend","Spring domain backend"),body:d(["The backend models products, devices, warehouses, and transactions with validation, security, WebSocket messaging, PDF rendering, and email services.","A separate mock Node backend exists for local development, but the real product backbone is the Spring service."],["Backend urunleri, cihazlari, depolari ve islemleri validation, security, WebSocket mesajlasma, PDF render ve email servisleriyle modelliyor.","Yerel gelistirme icin ayri bir mock Node backend var, ancak gercek urun omurgasi Spring servisi."])}],evidence:d(["The local source trees show desktop, mobile, and backend packages with distinct responsibilities.","Mobile screens include inventory, cart, transactions, product add, and enrollment flows.","Spring controllers cover products, transactions, warehouses, customers, devices, and enrollment."],["Yerel kaynak agaclari ayri sorumluluklara sahip desktop, mobile ve backend paketleri gosteriyor.","Mobil ekranlar envanter, sepet, islemler, urun ekleme ve enrollment akislarini iceriyor.","Spring controller'lari urun, islem, depo, musteri, cihaz ve enrollment alanlarini kapsiyor."])},{slug:"ft-transcendence",title:"ft_transcendence",year:"2026",featured:!0,privacyMode:"public",tag:e("Realtime Pong platform","Gercek zamanli Pong platformu"),summary:e("A Docker-first full-stack Pong platform with local and multiplayer modes, chat, social features, tournament flows, and auth built around a Fastify + WebSocket backend.","Fastify + WebSocket backend etrafinda kurulu local ve multiplayer modlar, chat, sosyal ozellikler, turnuva akislari ve auth iceren Docker-first full-stack Pong platformu."),impact:e("The project goes beyond a game screen. It combines account flows, social graph behavior, tournament state, realtime sessions, and browser-side game rendering into one product surface.","Proje tek bir oyun ekraninin otesine geciyor. Hesap akislarini, sosyal graf davranisini, turnuva durumunu, gercek zamanli oturumlari ve tarayici icinde oyun render'ini ayni urun yuzeyinde birlestiriyor."),role:e("Full-stack game platform engineering","Full-stack oyun platformu muhendisligi"),status:e("Guest runtime captures and disposable profile capture verified locally","Guest runtime capture'lari ve disposable profile goruntusu yerelde dogrulandi"),stack:["TypeScript","Fastify","SQLite","WebSocket","Vite","Docker Compose","JWT","OAuth","2FA"],links:[{label:e("GitHub repository","GitHub deposu"),href:"https://github.com/phinn12/ft_transcendence",external:!0,style:"primary"}],metrics:[c("4 gameplay surfaces","4 oyun yuzeyi","Single, classic, 2v2, tournament","Single, classic, 2v2, tournament"),c("Auth + 2FA + OAuth","Auth + 2FA + OAuth","Account system","Hesap sistemi"),c("Social + chat","Sosyal + chat","Product layer","Urun katmani"),c("Docker-first","Docker-first","Runtime model","Calisma modeli")],gallery:[{type:"image",src:"./assets/transcendence/ft-transcendence-login.png",alt:e("ft_transcendence login screen","ft_transcendence login ekrani"),caption:e("Login view captured from the local project workspace.","Yerel proje calisma alanindan alinmis login goruntusu."),sourceNote:"Existing verified local screenshot from workspace root."},{type:"image",src:"./assets/transcendence/ft-transcendence-guest-home.png",alt:e("ft_transcendence guest home","ft_transcendence guest home ekrani"),caption:e("Guest home state captured from the running stack, showing the unauthenticated gameplay entry points.","Calisan stack'ten alinmis guest home durumu; auth'suz gameplay giris noktalarini gosteriyor."),sourceNote:"Captured from the running local Docker stack on 2026-04-09."},{type:"image",src:"./assets/transcendence/ft-transcendence-single-player.png",alt:e("ft_transcendence single player game","ft_transcendence single player oyunu"),caption:e("Single-player runtime capture showing the browser-rendered Pong surface and scoreboard shell.","Tarayicida render edilen Pong sahasi ve skor kabugunu gosteren single-player runtime capture."),sourceNote:"Captured from the running local Docker stack on 2026-04-09."},{type:"image",src:"./assets/transcendence/ft-transcendence-tournament-queue.png",alt:e("ft_transcendence tournament guest queue","ft_transcendence turnuva guest kuyrugu"),caption:e("Guest tournament queue captured from the live local run, including bracket onboarding and queue state.","Canli yerel calismadan alinmis guest tournament queue goruntusu; bracket onboarding ve kuyruk durumunu iceriyor."),sourceNote:"Captured from the running local Docker stack on 2026-04-09."},{type:"image",src:"./assets/transcendence/ft-transcendence-profile.png",alt:e("ft_transcendence profile page","ft_transcendence profil sayfasi"),caption:e("Profile page captured after creating a disposable local account to verify the authenticated product surface.","Kimlik dogrulanmis urun yuzeyini dogrulamak icin disposable yerel hesap olusturulduktan sonra alinmis profil sayfasi."),sourceNote:"Captured from the running local Docker stack on 2026-04-09 after disposable signup."},{type:"diagram",src:"./assets/transcendence/transcendence-system.svg",alt:e("ft_transcendence system diagram","ft_transcendence sistem diyagrami"),caption:e("Product map across Fastify services, SQLite persistence, realtime routes, and browser-side page classes.","Fastify servisleri, SQLite kaliciligi, gercek zamanli route'lar ve tarayici tarafli page siniflari arasindaki urun haritasi."),sourceNote:"Generated from README and verified source structure."}],features:[{title:e("Multiple game modes","Coklu oyun modlari"),description:e("Single-player, local 1v1, classic multiplayer, 2v2, and tournament flows coexist inside one interface model.","Single-player, local 1v1, classic multiplayer, 2v2 ve turnuva akislarinin tamami tek bir arayuz modeli icinde birlikte calisiyor.")},{title:e("Account and security layer","Hesap ve guvenlik katmani"),description:e("JWT cookies, Google OAuth hooks, password flows, and 2FA routes push the project beyond a demo game.","JWT cookie'leri, Google OAuth akislari, sifre surecleri ve 2FA route'lari projeyi demo oyunun otesine tasiyor.")},{title:e("Social product features","Sosyal urun ozellikleri"),description:e("Friends, blocked users, user search, chat rooms, match history, and tournament history are treated as first-class product surfaces.","Arkadaslar, engellenen kullanicilar, kullanici arama, chat odalari, mac gecmisi ve turnuva gecmisi birinci sinif urun yuzeyleri olarak ele aliniyor.")},{title:e("Realtime state handling","Gercek zamanli durum yonetimi"),description:e("WebSocket-backed game and tournament state is handled alongside standard REST account and data routes.","WebSocket destekli oyun ve turnuva durumu, klasik REST hesap ve veri route'lariyla birlikte yonetiliyor.")}],workflow:[{title:e("Bootstrap through Docker","Docker ile bootstrap et"),description:e("The stack is designed to build and run through Docker Compose with a combined startup script.","Stack, Docker Compose ve birlesik baslangic script'i ile build edilip calismak uzere tasarlanmis.")},{title:e("Authenticate or join as guest","Kimlik dogrula ya da guest olarak gir"),description:e("Some paths require full auth while local and guest-oriented gameplay surfaces remain easier to enter.","Bazi akislar tam auth isterken local ve guest odakli gameplay yuzeyleri daha kolay girilebilir kaliyor.")},{title:e("Move into realtime sessions","Gercek zamanli oturumlara gec"),description:e("Game rooms and tournament flows open WebSocket channels that drive browser-side rendering and state transitions.","Oyun odalari ve turnuva akislarinda tarayici tarafli render ve durum gecislerini suren WebSocket kanallari aciliyor.")},{title:e("Persist player history","Oyuncu gecmisini kalici hale getir"),description:e("Match results, friendships, tournament history, and profile stats are stored into SQLite-backed product state.","Mac sonuclari, arkadasliklar, turnuva gecmisi ve profil istatistikleri SQLite tabanli urun durumuna yaziliyor.")}],architecture:[{title:e("Backend service layer","Backend servis katmani"),body:d(["Fastify handles auth, user, chat, game, and admin routes while also registering WebSocket endpoints.","SQLite keeps the product state local and portable for a 42-style team project workflow."],["Fastify auth, user, chat, game ve admin route'larini yonetirken WebSocket endpoint'lerini de kaydediyor.","SQLite urun durumunu 42 tarzi takim projesi akisi icin yerel ve tasinabilir tutuyor."])},{title:e("Frontend page model","Frontend sayfa modeli"),body:d(["The frontend is a TypeScript SPA without React. Page classes render DOM directly and coordinate navigation through global state.","That approach keeps the project close to systems-style explicit control rather than framework-heavy abstraction."],["Frontend React kullanmayan bir TypeScript SPA. Page siniflari DOM'u dogrudan render ediyor ve gezinmeyi global state ile koordine ediyor.","Bu yaklasim projeyi framework agir soyutlamalar yerine sistem programlamaya daha yakin acik kontrol alaninda tutuyor."])},{title:e("Gameplay and product shell","Gameplay ve urun kabugu"),body:d(["Local gameplay, multiplayer canvases, profile pages, chat, and tournaments all live under one visual system.","It is effectively a game product platform, not only a game loop implementation."],["Local gameplay, multiplayer canvas'lar, profil sayfalari, chat ve turnuvalar ayni gorsel sistem altinda yasiyor.","Yani yalnizca bir oyun dongusu implementasyonu degil, bir oyun urun platformu."])}],evidence:d(["The repository contains dedicated pages for login, signup, profile, friends, blocked users, chat, match history, and tournaments.","Backend routes include auth, user, chat, game, admin, and 2FA surfaces.","The current local database exists but is empty, so richer profile capture requires signup or seeded data."],["Repo login, signup, profil, arkadaslar, engellenenler, chat, mac gecmisi ve turnuvalar icin ayri sayfalar iceriyor.","Backend route'lari auth, user, chat, game, admin ve 2FA yuzeylerini kapsiyor.","Mevcut yerel veritabani var ama bos; bu nedenle daha zengin profil capture icin signup veya seed veri gerekiyor."])}],g=b.reduce((a,t)=>(a[t.slug]=t,a),{}),A=[{title:"webserv",year:"2026",stack:["C++98","poll()","CGI","Sockets"],href:"https://github.com/phinn12/webserv",summary:e("An nginx-style HTTP server with manual socket handling, poll-driven concurrency, CGI, uploads, redirects, and config parsing.","Manuel socket yonetimi, poll tabanli eszamanlilik, CGI, upload, redirect ve config parsing iceren nginx benzeri bir HTTP server."),terminalLabel:e("verified run","dogrulanmis calisma"),terminalLines:["$ make","$ ./webserv config.conf","listen 127.0.0.1:4444","$ curl http://127.0.0.1:4444/","<html>sample page served</html>"]},{title:"minishell",year:"2026",stack:["C","Readline","Pipes","Redirections"],href:"https://github.com/phinn12/minishell",summary:e("A shell implementation with parsing, environment handling, pipelines, redirections, and builtin execution.","Parsing, environment yonetimi, pipe, redirection ve builtin execution iceren bir shell implementasyonu."),terminalLabel:e("current state","mevcut durum"),terminalLines:["readline()","  -> parser","  -> redirects","  -> executor","  -> builtins / execve"]},{title:"SO_LONG",year:"2026",stack:["C","MiniLibX","Flood fill","Tile maps"],href:"https://github.com/phinn12/SO_LONG",summary:e("A small 2D game with map validation, reachability checks, collectible rules, and custom sprite-based rendering.","Map validation, erisebilirlik kontrolu, collectible kurallari ve custom sprite render iceren kucuk bir 2D oyun."),media:{src:"./assets/archive/so-long-demo.gif",alt:e("SO_LONG preview","SO_LONG onizleme")},terminalLabel:e("runtime demo","calisma demosu"),terminalLines:["./so_long maps/map.ber","W A S D -> move","collect all C","reach E to finish"]},{title:"push_swap",year:"2026",stack:["C","Sorting","Median partition","Stack ops"],href:"https://github.com/phinn12/push_swap",summary:e("A constrained sorting engine that emits only allowed stack operations while partitioning around medians for larger inputs.","Buyuk girdilerde median etrafinda partition yapan ve yalniz izinli stack operasyonlarini ureten kisitli bir sorting motoru."),terminalLabel:e("example output","ornek cikti"),terminalLines:["$ ./push_swap 2 1 3","sa",'$ ./push_swap "3 2 5 1 4"',"pb","ra"]},{title:"Libft",year:"2026",stack:["C","Static library","String utils","Memory utils"],href:"https://github.com/phinn12/Libft",summary:e("A custom standard-library subset that became the base dependency for later systems projects.","Daha sonraki sistem projeleri icin temel bagimlilik haline gelen custom bir standart kutuphane alt kumesi."),terminalLabel:e("library surface","kutuphane yuzeyi"),terminalLines:["ft_memcpy","ft_split","ft_strjoin","ft_itoa","libft.a"]},{title:"get_next_line",year:"2026",stack:["C","Static buffers","File descriptors"],href:"https://github.com/phinn12/get_next_line",summary:e("A line-by-line reader that preserves unread remainder across calls and supports multi-FD bonus behavior.","Cagrilar arasinda okunmayan parcayi koruyan ve bonus tarafinda coklu FD davranisi destekleyen satir satir okuyucu."),terminalLabel:e("usage pattern","kullanim deseni"),terminalLines:["while ((line = get_next_line(fd)) != NULL) {",'  printf("%s", line);',"  free(line);","}"]},{title:"ft_printf",year:"2026",stack:["C","Variadic args","Formatting"],href:"https://github.com/phinn12/ft_printf",summary:e("A custom printf implementation covering the mandatory conversion set and packaged as a static library.","Zorunlu conversion set'ini kapsayan ve static library olarak paketlenmis custom printf implementasyonu."),terminalLabel:e("supported conversions","desteklenen donusumler"),terminalLines:["%c %s %p","%d %i %u","%x %X %%","libftprintf.a"]}],f=document.getElementById("app"),u=document.body.dataset.page??"home",S="ibkocak-portfolio-locale",I=()=>{const a=window.localStorage.getItem(S);return a==="tr"||a==="en"?a:window.navigator.language.toLowerCase().startsWith("tr")?"tr":"en"};let i=I();const r=(a,t)=>a[t],k=a=>a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),$=()=>{if(u==="home")return i==="tr"?"Ibrahim Kocak | Sistem ve Urun Muhendisligi":"Ibrahim Kocak | Systems & Product Engineering";const a=g[u];return i==="tr"?`${a.title} | Ibrahim Kocak`:`${a.title} | Ibrahim Kocak`},L=()=>r(u==="home"?s.heroSummary:g[u].summary,i),M=()=>{const a=n.siteUrl.replace(/\/$/,"");if(u==="home")return`${a}${n.socialCard.slice(1)}`;const t=g[u].gallery[0],o=t.type==="video"?t.poster??t.src:t.src;return`${a}${o.slice(1)}`},R=()=>{if(u==="home")return i==="tr"?"Ibrahim Kocak portfoy sosyal karti":"Ibrahim Kocak portfolio social card";const a=g[u].gallery[0];return r(a.alt,i)},w=()=>{switch(u){case"home":return`${n.siteUrl}/`;case"nexusroute":return`${n.siteUrl}/nexusroute.html`;case"stokchu":return`${n.siteUrl}/stokchu.html`;default:return`${n.siteUrl}/ft-transcendence.html`}},y=(a,t)=>{const o=document.head.querySelector(a);o&&(o.content=t)},D=()=>{document.documentElement.lang=i,document.title=$();const a=L(),t=M(),o=R(),p=$();y('meta[name="description"]',a),y('meta[property="og:title"]',p),y('meta[property="og:description"]',a),y('meta[property="og:url"]',w()),y('meta[property="og:image"]',t),y('meta[property="og:image:alt"]',o),y('meta[name="twitter:title"]',p),y('meta[name="twitter:description"]',a),y('meta[name="twitter:image"]',t),y('meta[name="twitter:image:alt"]',o);const l=document.head.querySelector('link[rel="canonical"]');l&&(l.href=w())},h=(a="")=>{const t=u==="home"?"index.html":"./index.html";return a?`${t}#${a}`:t},O=a=>{switch(a){case"nexusroute":return u==="home"?"./nexusroute.html":"nexusroute.html";case"stokchu":return u==="home"?"./stokchu.html":"stokchu.html";default:return u==="home"?"./ft-transcendence.html":"ft-transcendence.html"}},N=()=>`
  <div class="locale-toggle" aria-label="Locale switcher">
    <button class="locale-pill ${i==="tr"?"is-active":""}" data-locale="tr" aria-pressed="${i==="tr"}">TR</button>
    <button class="locale-pill ${i==="en"?"is-active":""}" data-locale="en" aria-pressed="${i==="en"}">EN</button>
  </div>
`,z=(a,t)=>{const o=a.type==="video"?a.poster??a.src:a.src,p=a.type==="video"?"Video":a.type==="diagram"?i==="tr"?"Diyagram":"Diagram":null;return`
    <div class="${t}">
      <img src="${o}" alt="${r(a.alt,i)}" loading="lazy" />
      ${p?`<span class="preview-badge">${p}</span>`:""}
    </div>
  `},G=()=>`
  <a class="skip-link" href="#main-content">${i==="tr"?"Ana icerige gec":"Skip to main content"}</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="${h()}">
        <span class="brand-avatar" aria-hidden="true">
          <img src="./assets/profile/ibrahim-kocak-portrait.jpeg" alt="" />
        </span>
        <span>
          <strong>${n.name}</strong>
          <span>@${n.handle}</span>
        </span>
      </a>
      <nav class="site-nav" aria-label="Primary">
        <a href="${h("featured-work")}">${r(s.nav.work,i)}</a>
        <a href="${h("archive")}">${r(s.nav.archive,i)}</a>
        <a href="${h("cv")}">${r(s.nav.cv,i)}</a>
        <a href="${h("contact")}">${r(s.nav.contact,i)}</a>
      </nav>
      ${N()}
    </div>
  </header>
`,F=()=>T.map(a=>`
        <article class="metric-card">
          <div class="metric-value">${r(a.value,i)}</div>
          <div class="metric-label">${r(a.label,i)}</div>
        </article>
      `).join(""),E=()=>x.map(a=>`
        <article class="timeline-card">
          <div class="timeline-period">${a.period}</div>
          <h3>${a.company}</h3>
          <p class="timeline-role">${r(a.role,i)}</p>
          <ul class="timeline-list">
            ${r(a.bullets,i).map(t=>`<li>${t}</li>`).join("")}
          </ul>
        </article>
      `).join(""),j=()=>P.map(a=>`
        <article class="skill-card">
          <h3>${r(a.title,i)}</h3>
          <div class="chip-wrap">
            ${a.items.map(t=>`<span class="chip">${k(t)}</span>`).join("")}
          </div>
        </article>
      `).join(""),_=a=>a.links.map(t=>{const o=["cta-button"];o.push(t.style==="ghost"?"is-ghost":t.style==="secondary"?"is-secondary":"is-primary");const p=t.external?' rel="noreferrer noopener"':"",l=t.external?' target="_blank"':"",m=t.href==="#top"?"#":t.href;return`<a class="${o.join(" ")}" href="${m}"${l}${p}>${r(t.label,i)}</a>`}).join(""),H=()=>b.map(a=>`
        <article class="signal-card">
          <span>${a.title}</span>
          <strong>${r(a.tag,i)}</strong>
          <p>${r(a.status,i)}</p>
        </article>
      `).join(""),B=()=>b.map(a=>`
        <article class="feature-card">
          ${z(a.gallery[0],"feature-preview")}
          <div class="feature-card-body">
            <div class="feature-card-top">
              <span class="eyebrow">${r(a.tag,i)}</span>
              <span class="card-year">${a.year}</span>
            </div>
            <h3>${a.title}</h3>
            <p class="feature-summary">${r(a.summary,i)}</p>
            <p class="feature-impact">${r(a.impact,i)}</p>
            <div class="chip-wrap">
              ${a.stack.slice(0,6).map(t=>`<span class="chip">${k(t)}</span>`).join("")}
            </div>
            <a class="feature-link" href="${O(a.slug)}">${i==="tr"?"Case study ac":"Open case study"}</a>
          </div>
        </article>
      `).join(""),U=a=>a.media?`
      <div class="archive-media">
        <img src="${a.media.src}" alt="${r(a.media.alt,i)}" loading="lazy" />
      </div>
    `:`
    <div class="terminal-visual">
      <div class="terminal-label">${r(a.terminalLabel,i)}</div>
      <pre>${a.terminalLines.map(k).join(`
`)}</pre>
    </div>
  `,W=()=>A.map(a=>`
        <article class="archive-card">
          ${U(a)}
          <div class="archive-copy">
            <div class="feature-card-top">
              <span class="eyebrow">${k(a.stack[0])}</span>
              <span class="card-year">${a.year}</span>
            </div>
            <h3>${a.title}</h3>
            <p>${r(a.summary,i)}</p>
            <div class="chip-wrap">
              ${a.stack.map(t=>`<span class="chip">${k(t)}</span>`).join("")}
            </div>
            <a class="feature-link" href="${a.href}" target="_blank" rel="noreferrer noopener">GitHub</a>
          </div>
        </article>
      `).join(""),Q=()=>{const a=i==="tr"?["42 Istanbul yazilim muhendisligi ogrencisi","C / C++ / Unix / networking odakli sistem arka plani","Rota optimizasyonu, inventory operasyonlari ve realtime urunler","Pazaryeri ve online satis operasyon deneyimi"]:["42 Istanbul software engineering student","C / C++ / Unix / networking systems background","Route optimization, inventory operations, and realtime products","Marketplace and online sales operations experience"];return`
    <div class="cv-grid">
      <div class="cv-preview">
        <img src="./assets/cv/cv-preview.png" alt="CV preview" loading="lazy" />
      </div>
      <div class="cv-copy">
        <p>${r(s.cvBody,i)}</p>
        <ul class="timeline-list">
          ${a.map(t=>`<li>${t}</li>`).join("")}
        </ul>
        <div class="button-row">
          <a class="cta-button is-primary" href="${n.cv}" download>${i==="tr"?"CV indir":"Download CV"}</a>
          <a class="cta-button is-secondary" href="${n.github}" target="_blank" rel="noreferrer noopener">GitHub</a>
        </div>
      </div>
    </div>
  `},V=()=>{const t=`
      <a class="contact-card" href="${n.linkedin}" target="_blank" rel="noreferrer noopener">
        <span class="contact-label">LinkedIn</span>
        <strong>${i==="tr"?"Profil ac":"Open profile"}</strong>
      </a>
    `;return`
    <div class="contact-links">
      <a class="contact-card" href="mailto:${n.email}">
        <span class="contact-label">Email</span>
        <strong>${n.email}</strong>
      </a>
      <a class="contact-card" href="${n.github}" target="_blank" rel="noreferrer noopener">
        <span class="contact-label">GitHub</span>
        <strong>@${n.handle}</strong>
      </a>
      ${t}
      <a class="contact-card" href="${n.cv}" download>
        <span class="contact-label">CV</span>
        <strong>${i==="tr"?"PDF indir":"Download PDF"}</strong>
      </a>
    </div>
  `},K=()=>`
  <main id="main-content" class="site-main">
    <section class="hero-section">
      <div class="shell hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">${r(s.heroEyebrow,i)}</span>
          <h1>${r(s.heroTitle,i)}</h1>
          <p class="hero-summary">${r(s.heroSummary,i)}</p>
          <div class="button-row">
            <a class="cta-button is-primary" href="#featured-work">${r(s.heroCtaPrimary,i)}</a>
            <a class="cta-button is-secondary" href="${n.cv}" download>${r(s.heroCtaSecondary,i)}</a>
            <a class="cta-button is-ghost" href="#contact">${r(s.heroCtaGhost,i)}</a>
          </div>
          <div class="hero-signal-grid">
            ${H()}
          </div>
        </div>
        <aside class="hero-aside route-grid">
          <div class="portrait-card">
            <div class="portrait-frame">
              <img src="./assets/profile/ibrahim-kocak-portrait.jpeg" alt="${n.name}" loading="eager" />
            </div>
            <div class="portrait-copy">
              <span>42 Istanbul / @${n.handle}</span>
              <strong>${i==="tr"?"Backend, sistemler ve operasyonel urun akislarina odaklaniyorum.":"Focused on backend, systems, and operational product flows."}</strong>
            </div>
          </div>
          <div class="hero-info-grid">
            <div class="hero-badge">
              <span>${i==="tr"?"Konum":"Location"}</span>
              <strong>${r(n.location,i)}</strong>
            </div>
            <div class="hero-badge">
              <span>GitHub</span>
              <strong>@${n.handle}</strong>
            </div>
            <div class="hero-badge">
              <span>${i==="tr"?"Odak":"Focus"}</span>
              <strong>${i==="tr"?"Sistemler + operasyon urunleri":"Systems + operational products"}</strong>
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
        <span class="section-kicker">${r(s.aboutTitle,i)}</span>
        <h2>${r(s.aboutTitle,i)}</h2>
      </div>
      <div class="long-copy">
        <p>${r(s.aboutIntro,i)}</p>
        ${r(s.aboutBody,i).map(a=>`<p>${a}</p>`).join("")}
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell section-grid">
        <div>
          <span class="section-kicker">${r(s.experienceTitle,i)}</span>
          <h2>${r(s.experienceTitle,i)}</h2>
          <div class="timeline-grid">
            ${E()}
          </div>
        </div>
        <div>
          <span class="section-kicker">${r(s.skillsTitle,i)}</span>
          <h2>${r(s.skillsTitle,i)}</h2>
          <div class="skills-grid">
            ${j()}
          </div>
        </div>
      </div>
    </section>

    <section id="featured-work" class="section shell">
      <span class="section-kicker">${r(s.featuredTitle,i)}</span>
      <h2>${r(s.featuredTitle,i)}</h2>
      <div class="featured-grid">
        ${B()}
      </div>
    </section>

    <section id="archive" class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${r(s.archiveTitle,i)}</span>
        <h2>${r(s.archiveTitle,i)}</h2>
        <p class="section-intro">${r(s.archiveIntro,i)}</p>
        <div class="archive-grid">
          ${W()}
        </div>
      </div>
    </section>

    <section id="cv" class="section shell">
      <span class="section-kicker">${r(s.cvTitle,i)}</span>
      <h2>${r(s.cvTitle,i)}</h2>
      ${Q()}
    </section>

    <section id="contact" class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${r(s.contactTitle,i)}</span>
        <h2>${r(s.contactTitle,i)}</h2>
        <p class="section-intro">${r(s.contactBody,i)}</p>
        ${V()}
      </div>
    </section>
  </main>
`,q=a=>`
    <article class="gallery-card">
      ${a.type==="video"?`
        <div class="gallery-media ${a.masked?"is-masked":""}">
          <video controls playsinline preload="metadata" poster="${a.poster??""}">
            <source src="${a.src}" type="${a.mimeType??"video/mp4"}" />
            ${i==="tr"?"Tarayiciniz video etiketini desteklemiyor.":"Your browser does not support the video tag."}
          </video>
          ${a.masked?'<div class="media-mask" aria-hidden="true"></div>':""}
        </div>
      `:`
        <div class="gallery-media ${a.masked?"is-masked":""}">
          <img src="${a.src}" alt="${r(a.alt,i)}" loading="lazy" />
          ${a.masked?'<div class="media-mask" aria-hidden="true"></div>':""}
        </div>
      `}
      <div class="gallery-copy">
        <strong>${r(a.caption,i)}</strong>
        <span>${a.sourceNote}</span>
      </div>
    </article>
  `,Y=a=>a.map(t=>`
        <article class="body-card">
          <h3>${r(t.title,i)}</h3>
          ${r(t.body,i).map(o=>`<p>${o}</p>`).join("")}
        </article>
      `).join(""),J=a=>`
  <main id="main-content" class="site-main">
    <section class="project-hero">
      <div class="shell project-hero-grid">
        <div class="project-copy">
          <a class="back-link" href="${h("featured-work")}">${i==="tr"?"Ana sayfaya don":"Back to home"}</a>
          <span class="eyebrow">${r(a.tag,i)}</span>
          <h1>${a.title}</h1>
          <p class="hero-summary">${r(a.summary,i)}</p>
          <p class="project-impact">${r(a.impact,i)}</p>
          <div class="button-row">
            ${_(a)}
          </div>
        </div>
        <aside class="project-sidebar route-grid">
          <div class="project-lead">
            ${z(a.gallery[0],"project-lead-media")}
          </div>
          <div class="side-block">
            <span>${i==="tr"?"Rol":"Role"}</span>
            <strong>${r(a.role,i)}</strong>
          </div>
          <div class="side-block">
            <span>${i==="tr"?"Durum":"Status"}</span>
            <strong>${r(a.status,i)}</strong>
          </div>
          <div class="side-block">
            <span>${i==="tr"?"Gizlilik":"Privacy"}</span>
            <strong>${a.privacyMode==="public"?"Public":i==="tr"?"Private / anonimlestirilmis":"Private / anonymized"}</strong>
          </div>
          <div class="metrics-grid compact">
            ${a.metrics.map(t=>`
                  <article class="metric-card">
                    <div class="metric-value">${r(t.value,i)}</div>
                    <div class="metric-label">${r(t.label,i)}</div>
                  </article>
                `).join("")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section shell">
      <div class="split-section">
        <div>
          <span class="section-kicker">${i==="tr"?"Odak":"Focus"}</span>
          <h2>${i==="tr"?"Ne cozdum?":"What did I solve?"}</h2>
        </div>
        <div class="long-copy">
          <p>${r(a.impact,i)}</p>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${i==="tr"?"Galeri":"Gallery"}</span>
        <h2>${i==="tr"?"Dogrulanmis gorseller":"Verified visuals"}</h2>
        <div class="gallery-grid">
          ${a.gallery.map(q).join("")}
        </div>
      </div>
    </section>

    <section class="section shell">
      <div class="project-layout">
        <div>
          <span class="section-kicker">${i==="tr"?"Ozellikler":"Capabilities"}</span>
          <h2>${i==="tr"?"Temel yetenekler":"Key capabilities"}</h2>
          <div class="body-grid">
            ${a.features.map(t=>`
                  <article class="body-card">
                    <h3>${r(t.title,i)}</h3>
                    <p>${r(t.description,i)}</p>
                  </article>
                `).join("")}
          </div>
        </div>
        <aside class="stack-panel">
          <span class="section-kicker">Stack</span>
          <h3>${i==="tr"?"Teknoloji seti":"Technology set"}</h3>
          <div class="chip-wrap">
            ${a.stack.map(t=>`<span class="chip">${k(t)}</span>`).join("")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${i==="tr"?"Is akis":"Workflow"}</span>
        <h2>${i==="tr"?"Nasıl isliyor?":"How it works"}</h2>
        <div class="workflow-grid">
          ${a.workflow.map((t,o)=>`
                <article class="workflow-card">
                  <span class="workflow-step">0${o+1}</span>
                  <h3>${r(t.title,i)}</h3>
                  <p>${r(t.description,i)}</p>
                </article>
              `).join("")}
        </div>
      </div>
    </section>

    <section class="section shell">
      <span class="section-kicker">${i==="tr"?"Mimari":"Architecture"}</span>
      <h2>${i==="tr"?"Sistem duzeni":"System layout"}</h2>
      <div class="body-grid">
        ${Y(a.architecture)}
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${i==="tr"?"Kanıtlar":"Evidence"}</span>
        <h2>${i==="tr"?"Dogrulanmis notlar":"Verified notes"}</h2>
        <ul class="timeline-list">
          ${r(a.evidence,i).map(t=>`<li>${t}</li>`).join("")}
        </ul>
      </div>
    </section>
  </main>
`,X=()=>`
  <footer class="site-footer">
    <div class="shell footer-inner">
      <p>${r(s.footer,i)}</p>
      <a href="${n.github}" target="_blank" rel="noreferrer noopener">@${n.handle}</a>
    </div>
  </footer>
`,Z=()=>{document.querySelectorAll("[data-locale]").forEach(a=>{a.addEventListener("click",()=>{const t=a.dataset.locale;(t==="tr"||t==="en")&&(i=t,window.localStorage.setItem(S,i),C())})})},C=()=>{if(!f)return;D();const a=u==="home"?K():J(g[u]);f.innerHTML=`
    <div class="site-shell">
      ${G()}
      ${a}
      ${X()}
    </div>
  `,Z()};C();
