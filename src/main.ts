import { archiveProjects, experienceItems, featuredProjectMap, featuredProjects, homeCopy, siteMeta, skillClusters, summaryMetrics } from "./content";
import "./styles.css";
import type { ArchiveProject, GalleryAsset, Locale, LocalizedList, LocalizedString, PageId, Project, ProjectSlug } from "./types";

const app = document.getElementById("app");
const page = (document.body.dataset.page ?? "home") as PageId;
const localeKey = "ibkocak-portfolio-locale";

const resolveLocale = (): Locale => {
  const stored = window.localStorage.getItem(localeKey);
  if (stored === "tr" || stored === "en") {
    return stored;
  }

  return window.navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
};

let currentLocale = resolveLocale();

const pick = (value: LocalizedString | LocalizedList, locale: Locale): string | string[] => value[locale];

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const pageTitle = (): string => {
  if (page === "home") {
    return currentLocale === "tr"
      ? "Ibrahim Kocak | Sistem ve Ürün Mühendisliği"
      : "Ibrahim Kocak | Systems & Product Engineering";
  }

  const project = featuredProjectMap[page];
  return currentLocale === "tr"
    ? `${project.title} | Ibrahim Kocak`
    : `${project.title} | Ibrahim Kocak`;
};

const pageDescription = (): string => {
  if (page === "home") {
    return pick(homeCopy.heroSummary, currentLocale) as string;
  }

  return pick(featuredProjectMap[page].summary, currentLocale) as string;
};

const pageSocialImage = (): string => {
  const prefix = siteMeta.siteUrl.replace(/\/$/, "");
  if (page === "home") {
    return `${prefix}${siteMeta.socialCard.slice(1)}`;
  }

  const leadAsset = featuredProjectMap[page].gallery[0];
  const assetPath = leadAsset.type === "video" ? leadAsset.poster ?? leadAsset.src : leadAsset.src;
  return `${prefix}${assetPath.slice(1)}`;
};

const pageSocialAlt = (): string => {
  if (page === "home") {
    return currentLocale === "tr" ? "Ibrahim Kocak portföy sosyal kartı" : "Ibrahim Kocak portfolio social card";
  }

  const leadAsset = featuredProjectMap[page].gallery[0];
  return pick(leadAsset.alt, currentLocale) as string;
};

const pageUrl = (): string => {
  switch (page) {
    case "home":
      return `${siteMeta.siteUrl}/`;
    case "nexusroute":
      return `${siteMeta.siteUrl}/nexusroute.html`;
    case "stokchu":
      return `${siteMeta.siteUrl}/stokchu.html`;
    default:
      return `${siteMeta.siteUrl}/ft-transcendence.html`;
  }
};

const setMetaContent = (selector: string, value: string): void => {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.content = value;
  }
};

const syncDocumentMeta = (): void => {
  document.documentElement.lang = currentLocale;
  document.title = pageTitle();

  const description = pageDescription();
  const socialImage = pageSocialImage();
  const socialAlt = pageSocialAlt();
  const title = pageTitle();

  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[property="og:url"]', pageUrl());
  setMetaContent('meta[property="og:image"]', socialImage);
  setMetaContent('meta[property="og:image:alt"]', socialAlt);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
  setMetaContent('meta[name="twitter:image"]', socialImage);
  setMetaContent('meta[name="twitter:image:alt"]', socialAlt);

  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = pageUrl();
  }
};

const homeHref = (anchor = ""): string => {
  const prefix = page === "home" ? "index.html" : "./index.html";
  return anchor ? `${prefix}#${anchor}` : prefix;
};

const projectHref = (slug: ProjectSlug): string => {
  switch (slug) {
    case "nexusroute":
      return page === "home" ? "./nexusroute.html" : "nexusroute.html";
    case "stokchu":
      return page === "home" ? "./stokchu.html" : "stokchu.html";
    default:
      return page === "home" ? "./ft-transcendence.html" : "ft-transcendence.html";
  }
};

const renderLocaleToggle = (): string => `
  <div class="locale-toggle" aria-label="Locale switcher">
    <button class="locale-pill ${currentLocale === "tr" ? "is-active" : ""}" data-locale="tr" aria-pressed="${currentLocale === "tr"}">TR</button>
    <button class="locale-pill ${currentLocale === "en" ? "is-active" : ""}" data-locale="en" aria-pressed="${currentLocale === "en"}">EN</button>
  </div>
`;

const renderAssetPreview = (asset: GalleryAsset, className: string): string => {
  const src = asset.type === "video" ? asset.poster ?? asset.src : asset.src;
  const badge =
    asset.type === "video"
      ? currentLocale === "tr"
        ? "Video"
        : "Video"
      : asset.type === "diagram"
        ? currentLocale === "tr"
          ? "Diyagram"
          : "Diagram"
        : null;

  return `
    <div class="${className}">
      <img src="${src}" alt="${pick(asset.alt, currentLocale)}" loading="lazy" />
      ${badge ? `<span class="preview-badge">${badge}</span>` : ""}
    </div>
  `;
};

const renderHeader = (): string => `
  <a class="skip-link" href="#main-content">${currentLocale === "tr" ? "Ana içeriğe geç" : "Skip to main content"}</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="${homeHref()}">
        <span class="brand-avatar" aria-hidden="true">
          <img src="./assets/profile/ibrahim-kocak-portrait.jpeg" alt="" />
        </span>
        <span>
          <strong>${siteMeta.name}</strong>
          <span>@${siteMeta.handle}</span>
        </span>
      </a>
      <nav class="site-nav" aria-label="Primary">
        <a href="${homeHref("featured-work")}">${pick(homeCopy.nav.work, currentLocale)}</a>
        <a href="${homeHref("archive")}">${pick(homeCopy.nav.archive, currentLocale)}</a>
        <a href="${homeHref("cv")}">${pick(homeCopy.nav.cv, currentLocale)}</a>
        <a href="${homeHref("contact")}">${pick(homeCopy.nav.contact, currentLocale)}</a>
      </nav>
      ${renderLocaleToggle()}
    </div>
  </header>
`;

const renderMetrics = (): string =>
  summaryMetrics
    .map(
      (item) => `
        <article class="metric-card">
          <div class="metric-value">${pick(item.value, currentLocale)}</div>
          <div class="metric-label">${pick(item.label, currentLocale)}</div>
        </article>
      `
    )
    .join("");

const renderExperience = (): string =>
  experienceItems
    .map(
      (item) => `
        <article class="timeline-card">
          <div class="timeline-period">${item.period}</div>
          <h3>${item.company}</h3>
          <p class="timeline-role">${pick(item.role, currentLocale)}</p>
          <ul class="timeline-list">
            ${(pick(item.bullets, currentLocale) as string[])
              .map((bullet) => `<li>${bullet}</li>`)
              .join("")}
          </ul>
        </article>
      `
    )
    .join("");

const renderSkillClusters = (): string =>
  skillClusters
    .map(
      (cluster) => `
        <article class="skill-card">
          <h3>${pick(cluster.title, currentLocale)}</h3>
          <div class="chip-wrap">
            ${cluster.items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");

const renderProjectLinks = (project: Project): string =>
  project.links
    .map((link) => {
      const classes = ["cta-button"];
      classes.push(link.style === "ghost" ? "is-ghost" : link.style === "secondary" ? "is-secondary" : "is-primary");
      const rel = link.external ? ' rel="noreferrer noopener"' : "";
      const target = link.external ? ' target="_blank"' : "";
      const href = link.href === "#top" ? "#" : link.href;

      return `<a class="${classes.join(" ")}" href="${href}"${target}${rel}>${pick(link.label, currentLocale)}</a>`;
    })
    .join("");

const renderHeroSignals = (): string =>
  featuredProjects
    .map(
      (project) => `
        <article class="signal-card">
          <span>${project.title}</span>
          <strong>${pick(project.tag, currentLocale)}</strong>
          <p>${pick(project.status, currentLocale)}</p>
        </article>
      `
    )
    .join("");

const renderFeaturedCards = (): string =>
  featuredProjects
    .map(
      (project) => `
        <article class="feature-card">
          ${renderAssetPreview(project.gallery[0], "feature-preview")}
          <div class="feature-card-body">
            <div class="feature-card-top">
              <span class="eyebrow">${pick(project.tag, currentLocale)}</span>
              <span class="card-year">${project.year}</span>
            </div>
            <h3>${project.title}</h3>
            <p class="feature-summary">${pick(project.summary, currentLocale)}</p>
            <p class="feature-impact">${pick(project.impact, currentLocale)}</p>
            <div class="chip-wrap">
              ${project.stack.slice(0, 6).map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
            </div>
            <a class="feature-link" href="${projectHref(project.slug)}">${currentLocale === "tr" ? "Case study aç" : "Open case study"}</a>
          </div>
        </article>
      `
    )
    .join("");

const renderArchiveVisual = (project: ArchiveProject): string => {
  if (project.media) {
    return `
      <div class="archive-media">
        <img src="${project.media.src}" alt="${pick(project.media.alt, currentLocale)}" loading="lazy" />
      </div>
    `;
  }

  return `
    <div class="terminal-visual">
      <div class="terminal-label">${pick(project.terminalLabel, currentLocale)}</div>
      <pre>${project.terminalLines.map(escapeHtml).join("\n")}</pre>
    </div>
  `;
};

const renderArchiveCards = (): string =>
  archiveProjects
    .map(
      (project) => `
        <article class="archive-card">
          ${renderArchiveVisual(project)}
          <div class="archive-copy">
            <div class="feature-card-top">
              <span class="eyebrow">${escapeHtml(project.stack[0])}</span>
              <span class="card-year">${project.year}</span>
            </div>
            <h3>${project.title}</h3>
            <p>${pick(project.summary, currentLocale)}</p>
            <div class="chip-wrap">
              ${project.stack.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
            </div>
            <a class="feature-link" href="${project.href}" target="_blank" rel="noreferrer noopener">GitHub</a>
          </div>
        </article>
      `
    )
    .join("");

const renderCvHighlights = (): string => {
  const highlights =
    currentLocale === "tr"
      ? [
          "42 İstanbul'da Common Core tamamlandı, RNCP süreci devam ediyor",
          "C / C++ / Unix / networking odaklı güçlü sistem temeli",
          "Backend sistemleri, rota optimizasyonu ve operasyonel ürün geliştirme",
          "Pazaryeri ve online satış operasyon deneyimi",
        ]
      : [
          "42 Istanbul Common Core completed, RNCP phase in progress",
          "Strong C / C++ / Unix / networking systems background",
          "Backend systems, route optimization, and operational product delivery",
          "Marketplace and online sales operations experience",
        ];

  return `
    <div class="cv-grid">
      <div class="cv-preview">
        <img src="./assets/cv/cv-preview.png" alt="CV preview" loading="lazy" />
      </div>
      <div class="cv-copy">
        <p>${pick(homeCopy.cvBody, currentLocale)}</p>
        <ul class="timeline-list">
          ${highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <div class="button-row">
          <a class="cta-button is-primary" href="${siteMeta.cv}" download>${currentLocale === "tr" ? "CV indir" : "Download CV"}</a>
          <a class="cta-button is-secondary" href="${siteMeta.cvView}" target="_blank" rel="noreferrer noopener">${currentLocale === "tr" ? "Drive'da aç" : "Open on Drive"}</a>
          <a class="cta-button is-secondary" href="${siteMeta.github}" target="_blank" rel="noreferrer noopener">GitHub</a>
          <a class="cta-button is-ghost" href="${siteMeta.linkedin}" target="_blank" rel="noreferrer noopener">LinkedIn</a>
        </div>
      </div>
    </div>
  `;
};

const renderContactLinks = (): string => {
  const linkedinLabel = currentLocale === "tr" ? "LinkedIn" : "LinkedIn";
  const linkedinCard = siteMeta.linkedin
    ? `
      <a class="contact-card" href="${siteMeta.linkedin}" target="_blank" rel="noreferrer noopener">
        <span class="contact-label">${linkedinLabel}</span>
        <strong>${currentLocale === "tr" ? "Profil aç" : "Open profile"}</strong>
      </a>
    `
    : `
      <div class="contact-card is-muted">
        <span class="contact-label">${linkedinLabel}</span>
        <strong>${currentLocale === "tr" ? "İstek üzerine" : "Available on request"}</strong>
      </div>
    `;

  return `
    <div class="contact-links">
      <a class="contact-card" href="mailto:${siteMeta.email}">
        <span class="contact-label">Email</span>
        <strong>${siteMeta.email}</strong>
      </a>
      <a class="contact-card" href="${siteMeta.github}" target="_blank" rel="noreferrer noopener">
        <span class="contact-label">GitHub</span>
        <strong>@${siteMeta.handle}</strong>
      </a>
      ${linkedinCard}
      <a class="contact-card" href="${siteMeta.cvView}" target="_blank" rel="noreferrer noopener">
        <span class="contact-label">CV</span>
        <strong>${currentLocale === "tr" ? "Drive'da aç" : "Open on Drive"}</strong>
      </a>
    </div>
  `;
};

const renderHome = (): string => `
  <main id="main-content" class="site-main">
    <section class="hero-section">
      <div class="shell hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">${pick(homeCopy.heroEyebrow, currentLocale)}</span>
          <h1>${pick(homeCopy.heroTitle, currentLocale)}</h1>
          <p class="hero-summary">${pick(homeCopy.heroSummary, currentLocale)}</p>
          <div class="button-row">
            <a class="cta-button is-primary" href="#featured-work">${pick(homeCopy.heroCtaPrimary, currentLocale)}</a>
            <a class="cta-button is-secondary" href="${siteMeta.cv}" download>${pick(homeCopy.heroCtaSecondary, currentLocale)}</a>
            <a class="cta-button is-ghost" href="#contact">${pick(homeCopy.heroCtaGhost, currentLocale)}</a>
          </div>
          <div class="hero-signal-grid">
            ${renderHeroSignals()}
          </div>
        </div>
        <aside class="hero-aside route-grid">
          <div class="portrait-card">
            <div class="portrait-frame">
              <img src="./assets/profile/ibrahim-kocak-portrait.jpeg" alt="${siteMeta.name}" loading="eager" />
            </div>
            <div class="portrait-copy">
              <span>${currentLocale === "tr" ? "42 İstanbul" : "42 Istanbul"} / @${siteMeta.handle}</span>
              <strong>${currentLocale === "tr" ? "Backend, sistemler ve operasyonel ürün akışlarına odaklanıyorum." : "Focused on backend, systems, and operational product flows."}</strong>
            </div>
          </div>
          <div class="hero-info-grid">
            <div class="hero-badge">
              <span>${currentLocale === "tr" ? "Konum" : "Location"}</span>
              <strong>${pick(siteMeta.location, currentLocale)}</strong>
            </div>
            <div class="hero-badge">
              <span>GitHub</span>
              <strong>@${siteMeta.handle}</strong>
            </div>
            <div class="hero-badge">
              <span>${currentLocale === "tr" ? "Odak" : "Focus"}</span>
              <strong>${currentLocale === "tr" ? "Sistemler + operasyon ürünleri" : "Systems + operational products"}</strong>
            </div>
          </div>
          <div class="metrics-grid compact">
            ${renderMetrics()}
          </div>
        </aside>
      </div>
    </section>

    <section id="about" class="section shell split-section">
      <div>
        <span class="section-kicker">${pick(homeCopy.aboutTitle, currentLocale)}</span>
        <h2>${pick(homeCopy.aboutTitle, currentLocale)}</h2>
      </div>
      <div class="long-copy">
        <p>${pick(homeCopy.aboutIntro, currentLocale)}</p>
        ${(pick(homeCopy.aboutBody, currentLocale) as string[]).map((paragraph) => `<p>${paragraph}</p>`).join("")}
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell section-grid">
        <div>
          <span class="section-kicker">${pick(homeCopy.experienceTitle, currentLocale)}</span>
          <h2>${pick(homeCopy.experienceTitle, currentLocale)}</h2>
          <div class="timeline-grid">
            ${renderExperience()}
          </div>
        </div>
        <div>
          <span class="section-kicker">${pick(homeCopy.skillsTitle, currentLocale)}</span>
          <h2>${pick(homeCopy.skillsTitle, currentLocale)}</h2>
          <div class="skills-grid">
            ${renderSkillClusters()}
          </div>
        </div>
      </div>
    </section>

    <section id="featured-work" class="section shell">
      <span class="section-kicker">${pick(homeCopy.featuredTitle, currentLocale)}</span>
      <h2>${pick(homeCopy.featuredTitle, currentLocale)}</h2>
      <div class="featured-grid">
        ${renderFeaturedCards()}
      </div>
    </section>

    <section id="archive" class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${pick(homeCopy.archiveTitle, currentLocale)}</span>
        <h2>${pick(homeCopy.archiveTitle, currentLocale)}</h2>
        <p class="section-intro">${pick(homeCopy.archiveIntro, currentLocale)}</p>
        <div class="archive-grid">
          ${renderArchiveCards()}
        </div>
      </div>
    </section>

    <section id="cv" class="section shell">
      <span class="section-kicker">${pick(homeCopy.cvTitle, currentLocale)}</span>
      <h2>${pick(homeCopy.cvTitle, currentLocale)}</h2>
      ${renderCvHighlights()}
    </section>

    <section id="contact" class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${pick(homeCopy.contactTitle, currentLocale)}</span>
        <h2>${pick(homeCopy.contactTitle, currentLocale)}</h2>
        <p class="section-intro">${pick(homeCopy.contactBody, currentLocale)}</p>
        ${renderContactLinks()}
      </div>
    </section>
  </main>
`;

const renderGallery = (asset: GalleryAsset): string => {
  const media =
    asset.type === "video"
      ? `
        <div class="gallery-media ${asset.masked ? "is-masked" : ""}">
          <video controls playsinline preload="metadata" poster="${asset.poster ?? ""}">
            <source src="${asset.src}" type="${asset.mimeType ?? "video/mp4"}" />
            ${currentLocale === "tr" ? "Tarayıcınız video etiketini desteklemiyor." : "Your browser does not support the video tag."}
          </video>
          ${asset.masked ? `<div class="media-mask" aria-hidden="true"></div>` : ""}
        </div>
      `
      : `
        <div class="gallery-media ${asset.masked ? "is-masked" : ""}">
          <img src="${asset.src}" alt="${pick(asset.alt, currentLocale)}" loading="lazy" />
          ${asset.masked ? `<div class="media-mask" aria-hidden="true"></div>` : ""}
        </div>
      `;

  return `
    <article class="gallery-card">
      ${media}
      <div class="gallery-copy">
        <strong>${pick(asset.caption, currentLocale)}</strong>
        <span>${asset.sourceNote}</span>
      </div>
    </article>
  `;
};

const renderProjectSections = (sections: Project["architecture"]): string =>
  sections
    .map(
      (section) => `
        <article class="body-card">
          <h3>${pick(section.title, currentLocale)}</h3>
          ${(pick(section.body, currentLocale) as string[]).map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </article>
      `
    )
    .join("");

const renderProject = (project: Project): string => `
  <main id="main-content" class="site-main">
    <section class="project-hero">
      <div class="shell project-hero-grid">
        <div class="project-copy">
          <a class="back-link" href="${homeHref("featured-work")}">${currentLocale === "tr" ? "Ana sayfaya dön" : "Back to home"}</a>
          <span class="eyebrow">${pick(project.tag, currentLocale)}</span>
          <h1>${project.title}</h1>
          <p class="hero-summary">${pick(project.summary, currentLocale)}</p>
          <p class="project-impact">${pick(project.impact, currentLocale)}</p>
          <div class="button-row">
            ${renderProjectLinks(project)}
          </div>
        </div>
        <aside class="project-sidebar route-grid">
          <div class="project-lead">
            ${renderAssetPreview(project.gallery[0], "project-lead-media")}
          </div>
          <div class="side-block">
            <span>${currentLocale === "tr" ? "Rol" : "Role"}</span>
            <strong>${pick(project.role, currentLocale)}</strong>
          </div>
          <div class="side-block">
            <span>${currentLocale === "tr" ? "Durum" : "Status"}</span>
            <strong>${pick(project.status, currentLocale)}</strong>
          </div>
          <div class="side-block">
            <span>${currentLocale === "tr" ? "Gizlilik" : "Privacy"}</span>
            <strong>${project.privacyMode === "public" ? "Public" : currentLocale === "tr" ? "Private / anonimleştirilmiş" : "Private / anonymized"}</strong>
          </div>
          <div class="metrics-grid compact">
            ${project.metrics
              .map(
                (item) => `
                  <article class="metric-card">
                    <div class="metric-value">${pick(item.value, currentLocale)}</div>
                    <div class="metric-label">${pick(item.label, currentLocale)}</div>
                  </article>
                `
              )
              .join("")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section shell">
      <div class="split-section">
        <div>
          <span class="section-kicker">${currentLocale === "tr" ? "Odak" : "Focus"}</span>
          <h2>${currentLocale === "tr" ? "Ne çözdüm?" : "What did I solve?"}</h2>
        </div>
        <div class="long-copy">
          <p>${pick(project.impact, currentLocale)}</p>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${currentLocale === "tr" ? "Galeri" : "Gallery"}</span>
        <h2>${currentLocale === "tr" ? "Doğrulanmış görseller" : "Verified visuals"}</h2>
        <div class="gallery-grid">
          ${project.gallery.map(renderGallery).join("")}
        </div>
      </div>
    </section>

    <section class="section shell">
      <div class="project-layout">
        <div>
          <span class="section-kicker">${currentLocale === "tr" ? "Özellikler" : "Capabilities"}</span>
          <h2>${currentLocale === "tr" ? "Temel yetenekler" : "Key capabilities"}</h2>
          <div class="body-grid">
            ${project.features
              .map(
                (feature) => `
                  <article class="body-card">
                    <h3>${pick(feature.title, currentLocale)}</h3>
                    <p>${pick(feature.description, currentLocale)}</p>
                  </article>
                `
              )
              .join("")}
          </div>
        </div>
        <aside class="stack-panel">
          <span class="section-kicker">${currentLocale === "tr" ? "Stack" : "Stack"}</span>
          <h3>${currentLocale === "tr" ? "Teknoloji seti" : "Technology set"}</h3>
          <div class="chip-wrap">
            ${project.stack.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${currentLocale === "tr" ? "İş akışı" : "Workflow"}</span>
        <h2>${currentLocale === "tr" ? "Nasıl işliyor?" : "How it works"}</h2>
        <div class="workflow-grid">
          ${project.workflow
            .map(
              (step, index) => `
                <article class="workflow-card">
                  <span class="workflow-step">0${index + 1}</span>
                  <h3>${pick(step.title, currentLocale)}</h3>
                  <p>${pick(step.description, currentLocale)}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section shell">
      <span class="section-kicker">${currentLocale === "tr" ? "Mimari" : "Architecture"}</span>
      <h2>${currentLocale === "tr" ? "Sistem düzeni" : "System layout"}</h2>
      <div class="body-grid">
        ${renderProjectSections(project.architecture)}
      </div>
    </section>

    <section class="section section-soft">
      <div class="shell">
        <span class="section-kicker">${currentLocale === "tr" ? "Kanıtlar" : "Evidence"}</span>
        <h2>${currentLocale === "tr" ? "Doğrulanmış notlar" : "Verified notes"}</h2>
        <ul class="timeline-list">
          ${(pick(project.evidence, currentLocale) as string[]).map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    </section>
  </main>
`;

const renderFooter = (): string => `
  <footer class="site-footer">
    <div class="shell footer-inner">
      <p>${pick(homeCopy.footer, currentLocale)}</p>
      <a href="${siteMeta.github}" target="_blank" rel="noreferrer noopener">@${siteMeta.handle}</a>
    </div>
  </footer>
`;

const bindLocaleToggle = (): void => {
  document.querySelectorAll<HTMLButtonElement>("[data-locale]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextLocale = button.dataset.locale;
      if (nextLocale === "tr" || nextLocale === "en") {
        currentLocale = nextLocale;
        window.localStorage.setItem(localeKey, currentLocale);
        render();
      }
    });
  });
};

const render = (): void => {
  if (!app) {
    return;
  }

  syncDocumentMeta();

  const pageBody = page === "home" ? renderHome() : renderProject(featuredProjectMap[page]);

  app.innerHTML = `
    <div class="site-shell">
      ${renderHeader()}
      ${pageBody}
      ${renderFooter()}
    </div>
  `;

  bindLocaleToggle();
};

render();
