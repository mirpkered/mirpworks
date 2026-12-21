import { projects } from "./data/projects.js";

const nav = [
  ["/", "Mirpworks"],
  ["/projects/", "Projects"],
  ["/studio/", "Studio"],
  ["/about/", "About"],
  ["/reviews/", "Reviews"],
  ["/contact/", "Contact"]
];

const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
}[character]));

function wordmark() {
  return `<img class="brand-icon" src="/assets/brand/mirpworks-mark.jpg" alt="" width="36" height="32"><span>Mirpworks</span>`;
}

function brandLogo() {
  return `<span class="hero-logo-frame"><img src="/assets/brand/mirpworks-logo.jpg" alt="Mirpworks — Let’s play a game." width="1200" height="500"></span>`;
}

function layout({ title, description, path, content, bodyClass = "", canonicalUrl = "", titleOverride = "" }) {
  const pageTitle = titleOverride || (title === "Mirpworks" ? title : `${title} — Mirpworks`);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#111513">
  <title>${escapeHtml(pageTitle)}</title>
  ${canonicalUrl ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">` : ""}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
  <link rel="stylesheet" href="/assets/responsive-fix.css">
  <link rel="stylesheet" href="/assets/brand-integration.css">
  <link rel="stylesheet" href="/assets/contact.css">
  <link rel="stylesheet" href="/assets/density.css?v=d6cabef">
  <link rel="stylesheet" href="/assets/project-artwork.css">
  <script src="/assets/site.js" defer></script>
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell nav-wrap">
      <a class="wordmark" href="/" aria-label="Mirpworks home">${wordmark()}</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span>Menu</span><i aria-hidden="true"></i></button>
      <nav id="primary-nav" class="primary-nav" aria-label="Primary navigation">
        ${nav.map(([href, label]) => `<a href="${href}"${path === href || (href !== "/" && path.startsWith(href)) ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
    </div>
  </header>
  <main id="main">${content}</main>
  <footer class="site-footer">
    <div class="shell footer-grid">
      <div><a class="wordmark" href="/">${wordmark()}</a><p>Let’s play a game.</p></div>
      <nav aria-label="Footer navigation">${nav.slice(1).map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}</nav>
      <p class="copyright">© 2026 Mirpworks</p>
    </div>
  </footer>
</body>
</html>`;
}

function responsiveArtwork(artwork, { className, lazy = false, sizes }) {
  const img = `<img${className ? ` class="${className}"` : ""} src="${artwork.src}" alt="${artwork.alt}"${lazy ? ' loading="lazy"' : ""} decoding="async" width="${artwork.width}" height="${artwork.height}">`;
  if (!artwork.webp) return img;
  return `<picture><source type="image/webp" srcset="${artwork.webp}" sizes="${sizes}">${img}</picture>`;
}

function projectCard(project, compact = false) {
  return `<article class="project-card${project.featured ? " featured" : ""}${compact ? " compact" : ""}">
    ${project.logo ? `<div class="project-card-logo-panel project-card-logo-panel--${project.logo.layout}"><img class="project-card-logo" src="${project.logo.src}" alt="${project.logo.alt}" loading="lazy" decoding="async" width="${project.logo.width}" height="${project.logo.height}"></div>` : project.artwork ? `${responsiveArtwork(project.artwork, { className: "project-card-art", lazy: true, sizes: "auto, (min-width: 640px) 50vw, 100vw" })}` : ""}
    <div class="card-top"><span class="eyebrow">${project.type}</span>${project.status ? `<span class="status${project.statusStyle === "testing" ? " status-testing" : ""}">${project.status}</span>` : ""}</div>
    <div><h3><a href="/projects/${project.slug}/">${project.name}</a></h3>${compact ? "" : `<p>${project.overview}</p>`}</div>
    <div class="card-actions"><a class="text-link" href="/projects/${project.slug}/" aria-label="View ${project.name}">View project <span aria-hidden="true">↗</span></a>${project.links?.map(link => `<a class="text-link live-link" href="${link.href}" target="_blank" rel="noopener noreferrer">${link.label}${link.hideArrow ? "" : ` <span aria-hidden="true">↗</span>`}</a>`).join("") ?? ""}</div>
  </article>`;
}

const principles = [
  ["01", "Protect the play", "Theme the surfaces, never rearrange the gameplay. Environmental storytelling should enhance, not obscure, interaction."],
  ["02", "Design for people", "Mobile-first whenever practical. Accessibility is a feature. Readability comes before decoration."],
  ["03", "Build a coherent world", "Cohesion matters more than ornamentation, and every environment should have its own material language."],
  ["04", "Respect the screen", "Bottom screen space is valuable on mobile. Cosmetic changes should never reduce readability."],
  ["05", "Make it hold up", "Test before polishing. Design for long play sessions and for maintainability beyond the first release."],
  ["06", "Share the foundation", "Reusable assets belong to the studio, not individual games."]
];

export const pages = [
  {
    path: "/",
    output: "index.html",
    html: layout({
      title: "Mirpworks",
      description: "Mirpworks is an independent game and application development studio.",
      path: "/",
      bodyClass: "home",
      content: `<section class="hero"><picture class="hero-art" aria-hidden="true"><source type="image/webp" srcset="/assets/hero-960.webp 960w, /assets/hero-1672.webp 1672w" sizes="(max-width: 960px) 960px, 100vw"><img src="/assets/hero.png" alt="" width="1672" height="941" fetchpriority="high"></picture><div class="shell hero-inner"><p class="eyebrow">Independent game & application studio</p><h1 class="hero-logo">${brandLogo()}</h1><p class="hero-copy">Polished, approachable games and applications—made with thoughtful design, strong usability, and room for discovery.</p><a class="button" href="/projects/">Explore our projects <span aria-hidden="true">↗</span></a></div><p class="art-credit">Original studio artwork</p></section>
      <section class="section shell"><div class="section-heading"><div><p class="eyebrow">Selected work</p><h2>Projects in motion</h2></div><a class="text-link" href="/projects/">All projects <span aria-hidden="true">→</span></a></div><div class="project-grid feature-grid">${projects.filter(project => project.featured).map(project => projectCard(project)).join("")}</div></section>
      <section class="section ruled shell"><div class="section-heading"><div><p class="eyebrow">More from the studio</p><h2>In the workshop</h2></div></div><div class="compact-grid">${projects.filter(project => !project.featured).map(project => projectCard(project, true)).join("")}</div></section>
      <section class="studio-intro"><div class="shell split"><p class="eyebrow">About Mirpworks</p><div><h2>Thoughtful by design.<br>Built to last.</h2><p>Mirpworks is an independent studio exploring games and useful applications. We care about clear interfaces, accessible experiences, environmental storytelling, and foundations that remain maintainable over time.</p><a class="text-link" href="/about/">Meet the studio <span aria-hidden="true">→</span></a></div></div></section>`
    })
  },
  {
    path: "/projects/",
    output: "projects/index.html",
    html: layout({
      title: "Projects",
      description: "Games and applications by Mirpworks.",
      path: "/projects/",
      content: `<header class="page-head shell"><p class="eyebrow">Our work</p><h1>Projects</h1><p>Games and applications at different stages of development, united by clear interaction and durable design.</p></header>
      ${["Game", "Application"].map((type, index) => `<section class="section shell${index ? " ruled" : ""}"><div class="section-heading"><div><p class="eyebrow">${type === "Game" ? "Play" : "Tools"}</p><h2>${type}s</h2></div><span class="count">0${projects.filter(project => project.type === type).length}</span></div><div class="project-grid">${projects.filter(project => project.type === type).map(project => projectCard(project)).join("")}</div></section>`).join("")}`
    })
  },
  {
    path: "/studio/",
    output: "studio/index.html",
    html: layout({
      title: "Studio",
      description: "The design and development principles behind Mirpworks.",
      path: "/studio/",
      content: `<header class="page-head shell studio-head"><p class="eyebrow">How we work</p><h1>Play deserves<br>careful design.</h1><p>Our principles help us make clear decisions—from the first interaction to the last polish pass.</p></header>
      <section class="principles shell" aria-labelledby="principles-title"><div class="section-heading"><div><p class="eyebrow">Studio principles</p><h2 id="principles-title">A shared foundation</h2></div></div><div class="principle-list">${principles.map(([number, title, copy]) => `<article><span>${number}</span><h3>${title}</h3><p>${copy}</p></article>`).join("")}</div></section>
      <section class="section shell ruled"><div class="split"><p class="eyebrow">Looking ahead</p><div><h2>The studio library</h2><p>Future guides will turn these principles into practical standards for brand, interface design, accessibility, development, shared assets, and music. For now, the public foundation stays focused and useful.</p></div></div></section>`
    })
  },
  {
    path: "/about/",
    output: "about/index.html",
    html: layout({
      title: "About",
      description: "About Mirpworks, an independent game and application development studio.",
      path: "/about/",
      content: `<header class="page-head shell"><p class="eyebrow">About Mirpworks</p><h1>Small studio.<br>Long view.</h1></header>
      <section class="section shell"><div class="about-grid"><h2>We make games and applications with intention.</h2><div class="prose"><p>Mirpworks is an independent development studio focused on polished, approachable experiences. Our work spans games and practical applications, but the priorities stay consistent: thoughtful design, strong usability, accessibility, and maintainable foundations.</p><p>We value experimentation when it clarifies an idea. In games, environmental storytelling can add texture and meaning—but it should always support the player’s understanding of the world and never compete with interaction.</p><p>We build for the long term: testing before polishing, respecting the realities of mobile screens, and treating reusable work as part of a shared studio library.</p></div></div></section>
      <section class="closing-panel"><div class="shell"><p class="eyebrow">The invitation</p><p class="display-line">Let’s play a game.</p><a class="button light" href="/projects/">See what we’re making <span aria-hidden="true">↗</span></a></div></section>`
    })
  },
  {
    path: "/contact/",
    output: "contact/index.html",
    html: layout({
      title: "Contact",
      description: "Contact Mirpworks for general inquiries, support, or media and press.",
      path: "/contact/",
      content: `<header class="page-head shell"><p class="eyebrow">Get in touch</p><h1>Contact</h1><p>For general inquiries, support, or media and press, email us at <a href="mailto:contact@mirpworks.com">contact@mirpworks.com</a>.</p></header>
      <section class="section shell contact-section" aria-labelledby="contact-options"><div class="section-heading"><div><p class="eyebrow">How can we help?</p><h2 id="contact-options">Choose a topic</h2></div></div><div class="contact-grid"><a class="contact-card" href="mailto:contact@mirpworks.com"><span class="eyebrow">01</span><h3>General inquiries</h3><span class="text-link">Email Mirpworks <span aria-hidden="true">↗</span></span></a><a class="contact-card" href="mailto:contact@mirpworks.com"><span class="eyebrow">02</span><h3>Support / bug reports</h3><span class="text-link">Email Mirpworks <span aria-hidden="true">↗</span></span></a><a class="contact-card" href="mailto:contact@mirpworks.com"><span class="eyebrow">03</span><h3>Media / press</h3><span class="text-link">Email Mirpworks <span aria-hidden="true">↗</span></span></a></div></section>`
    })
  }
];

import { publicReviews, reviewCategories } from "./data/reviews.js";

const amazonDisclosure = "As an Amazon Associate I earn from qualifying purchases.";
const affiliateDisclosure = "Affiliate link: I may earn a commission if you purchase through this link.";
const reviewByCategory = (categoryId) => publicReviews.filter((review) => review.categoryId === categoryId);

const reviewCatalog = layout({
  title: "Reviews",
  description: "Mirpworks product reviews and transparent review-in-progress notes across books, games, technology, and everyday finds.",
  path: "/reviews/",
  canonicalUrl: "https://mirpworks.com/reviews/",
  content: `<header class="page-head shell review-page-head"><p class="eyebrow">Gear &amp; Reviews</p><h1>Reviews</h1><p>Original, first-hand reviews and transparent updates on reviews being prepared by the Mirpworks studio—kept separate from our games and applications.</p></header>
    <section class="review-disclosure shell" aria-label="Amazon Associates disclosure"><p>${amazonDisclosure}</p></section>
    <section class="section shell review-catalog" aria-labelledby="review-categories-title"><div class="section-heading"><div><p class="eyebrow">The catalog</p><h2 id="review-categories-title">Browse by category</h2></div></div>
      ${reviewCategories.map((category) => {
        const categoryReviews = reviewByCategory(category.id);
        return `<section class="review-category" id="${category.id}" aria-labelledby="${category.id}-title"><div class="review-category-heading"><h3 id="${category.id}-title">${escapeHtml(category.name)}</h3><span>${categoryReviews.length} ${categoryReviews.length === 1 ? "item" : "items"}</span></div>${categoryReviews.length ? `<div class="review-card-grid">${categoryReviews.map((review) => `<article class="review-card"><p class="eyebrow">${escapeHtml(category.name)}</p>${review.status === "in-progress" ? `<p class="review-status">Review in progress</p>` : ""}<h4><a href="/reviews/${encodeURIComponent(review.slug)}/">${escapeHtml(review.productTitle)}</a></h4>${review.productDescription ? `<p>${escapeHtml(review.productDescription)}</p>` : ""}<a class="text-link" href="/reviews/${encodeURIComponent(review.slug)}/">${review.status === "in-progress" ? "View details" : "Read review"} <span aria-hidden="true">↗</span></a></article>`).join("")}</div>` : `<p class="review-empty-category">No items in this category yet.</p>`}</section>`;
      }).join("")}
    </section>
    ${publicReviews.length ? `<section class="review-empty shell" aria-label="Review publication status"><p class="eyebrow">A note from the studio</p><h2>Some reviews are in progress.</h2><p>These pages identify products the owner possesses while original photos and first-hand impressions are being prepared. They are not completed reviews.</p></section>` : `<section class="review-empty shell" aria-label="Review publication status"><p class="eyebrow">A note from the studio</p><h2>Original reviews are coming.</h2><p>We’ll publish a review when we have our own experience and writing ready to share. Nothing is rated or recommended here until then.</p></section>`}`
});

pages.push({ path: "/reviews/", output: "reviews/index.html", html: reviewCatalog });

for (const review of publicReviews) {
  const category = reviewCategories.find((item) => item.id === review.categoryId);
  if (!category) throw new Error(`Published review ${review.slug} has an unknown category`);
  const publishedCopy = review.writtenReview?.sections?.map((section) => `<section class="review-copy-section"><h2>${escapeHtml(section.heading)}</h2>${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</section>`).join("") ?? "";
  const photographs = review.originalPhotographs?.length ? `<section class="review-gallery" aria-label="Original product photographs">${review.originalPhotographs.map((photo) => `<figure><img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy" decoding="async" width="${photo.width}" height="${photo.height}"><figcaption>${escapeHtml(photo.caption ?? "")}</figcaption></figure>`).join("")}</section>` : "";
  const video = review.videoReviewUrl ? `<p><a class="text-link" href="${escapeHtml(review.videoReviewUrl)}" target="_blank" rel="noopener noreferrer">Watch the video review <span aria-hidden="true">↗</span></a></p>` : "";
  const prosCons = review.pros?.length || review.cons?.length ? `<div class="review-pros-cons">${review.pros?.length ? `<section><h2>What worked for me</h2><ul>${review.pros.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>` : ""}${review.cons?.length ? `<section><h2>What didn’t</h2><ul>${review.cons.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>` : ""}</div>` : "";
  const dateMetadata = review.publishedAt ? `<p class="review-date">Published <time datetime="${escapeHtml(review.publishedAt)}">${escapeHtml(review.publishedAt)}</time>${review.updatedAt ? ` · Updated <time datetime="${escapeHtml(review.updatedAt)}">${escapeHtml(review.updatedAt)}</time>` : ""}</p>` : "";
  const affiliateCta = review.affiliateUrl ? `<aside class="review-affiliate" aria-label="Affiliate link disclosure"><p>${amazonDisclosure}</p><p>${affiliateDisclosure}</p><a class="button" href="${escapeHtml(review.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener noreferrer">View on Amazon <span aria-hidden="true">↗</span></a></aside>` : "";
  const progressNote = review.status === "in-progress" ? `<section class="review-progress-note" aria-label="Review status"><p>We own this item and are preparing a full Mirpworks review. Check back for original photos and first-hand impressions.</p></section>` : "";
  const pageDescription = review.status === "in-progress" ? `Review in progress for ${review.productTitle}. The owner possesses this item; original photos and first-hand impressions are being prepared.` : review.productDescription;
  const page = layout({
    title: review.productTitle,
    description: pageDescription,
    path: `/reviews/${review.slug}/`,
    canonicalUrl: `https://mirpworks.com/reviews/${review.slug}/`,
    content: `<header class="page-head shell review-detail-head"><a class="back-link" href="/reviews/">← Reviews</a><p class="eyebrow">${escapeHtml(category.name)}</p><h1>${escapeHtml(review.productTitle)}</h1>${review.status === "in-progress" ? `<p class="review-status">Review in progress</p>` : ""}${review.productDescription ? `<p>${escapeHtml(review.productDescription)}</p>` : ""}${dateMetadata}</header><article class="section shell review-detail">${progressNote}${review.writtenReview?.introduction ? `<div class="review-introduction"><p>${escapeHtml(review.writtenReview.introduction)}</p></div>` : ""}${photographs}${video}${publishedCopy}${prosCons}${review.recommendationSummary ? `<aside class="review-recommendation"><p class="eyebrow">In short</p><p>${escapeHtml(review.recommendationSummary)}</p></aside>` : ""}${affiliateCta}</article>`
  });
  pages.push({ path: `/reviews/${review.slug}/`, output: `reviews/${review.slug}/index.html`, html: page });
}

for (const project of projects) {
  pages.push({
    path: `/projects/${project.slug}/`,
    output: `projects/${project.slug}/index.html`,
    html: layout({
      title: project.name,
      titleOverride: project.pageTitle,
      description: project.metaDescription ?? `${project.name} is a ${project.type.toLowerCase()} project by Mirpworks.`,
      path: `/projects/${project.slug}/`,
      canonicalUrl: project.canonicalUrl ?? "",
      content: `<header class="project-hero shell"><a class="back-link" href="/projects/"><span aria-hidden="true">←</span> All projects</a><div class="project-title"><div class="project-title-main">${project.logo ? `<div class="project-brand-frame project-brand-frame--${project.logo.layout}"><img src="${project.logo.src}" alt="${project.logo.alt}" width="${project.logo.width}" height="${project.logo.height}" decoding="async"></div>` : ""}<div class="project-title-copy"><p class="eyebrow">${project.type}</p><h1>${project.name}</h1></div></div><dl>${project.status ? `<div><dt>Status</dt><dd>${project.statusStyle === "testing" ? `<span class="status status-testing">${project.status}</span>` : project.status}</dd></div>` : ""}<div><dt>Type</dt><dd>${project.type}</dd></div></dl></div></header>
      <section class="project-body shell"><div class="project-overview"><p class="eyebrow">Overview</p><h2>${project.overview}</h2></div>${project.links?.length || project.feedbackLink ? `<section class="project-links" aria-label="Project actions">${project.links?.map(link => `<a class="button" href="${link.href}" target="_blank" rel="noopener noreferrer">${link.label}${link.hideArrow ? "" : ` <span aria-hidden="true">↗</span>`}</a>`).join("") ?? ""}${project.feedbackLink ? `<a class="button" href="${project.feedbackLink.href}">${project.feedbackLink.label}</a>` : ""}</section>` : ""}${project.screenshots?.length ? `<section class="project-gallery" aria-label="${project.name} screenshots"><div class="section-heading"><div><p class="eyebrow">Screenshots</p><h2>See it in play</h2></div></div><div class="screenshot-grid">${project.screenshots.map((screenshot, index) => `<figure><a href="${screenshot.src}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size screenshot: ${screenshot.alt}"><img src="${screenshot.src}" alt="${screenshot.alt}" loading="lazy" decoding="async" width="${screenshot.width}" height="${screenshot.height}"></a><figcaption>${project.slug === "trivia-generator" ? ["Setup", "Text question", "Image question"][index] : ["Main menu", "Free-play puzzle", "Adventure map"][index] ?? `Screenshot ${index + 1}`}</figcaption></figure>`).join("")}</div></section>` : project.hidePlaceholder ? "" : `<div class="media-placeholder" role="img" aria-label="Media for ${project.name} will be added as development progresses"><span aria-hidden="true">MW—${String(projects.indexOf(project) + 1).padStart(2, "0")}</span><p>Project media<br>coming later</p></div>`}${project.engine || project.presentation || project.visualDirection || project.tone ? `<section class="project-facts" aria-label="Project details"><p class="eyebrow">At a glance</p><dl>${[["Engine", project.engine], ["Presentation", project.presentation], ["Visual direction", project.visualDirection], ["Tone", project.tone]].filter(([, value]) => value).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl></section>` : ""}${project.gameplay ? `<section class="gameplay-details"><p class="eyebrow">Gameplay</p><h2>Characters and roles</h2><ul>${project.gameplay.map(item => `<li>${item}</li>`).join("")}</ul></section>` : ""}${project.systems?.length || project.principles?.length ? `<div class="detail-grid">${project.systems?.length ? `<section><p class="eyebrow">${project.systemsHeading ?? "Major systems"}</p><h2>${project.systemsTitle ?? "Areas in development"}</h2><ul>${project.systems.map(item => `<li>${item}</li>`).join("")}</ul></section>` : ""}${project.principles?.length ? `<section><p class="eyebrow">Design principles</p><h2>What guides the work</h2><ul>${project.principles.map(item => `<li>${item}</li>`).join("")}</ul></section>` : ""}</div>` : ""}${project.status ? `<aside class="development-note"><p class="eyebrow">Development status</p><p>${project.developmentNote ?? "This page reflects the project’s current public status. More detail, media, and relevant links will be added as the work is ready to share."}</p></aside>` : ""}</section>`
    })
  });
}

for (const project of projects.filter(project => project.artwork || project.developmentNote)) {
  const page = pages.find(item => item.path === `/projects/${project.slug}/`);
  if (!page) continue;

  if (project.artwork) {
    const projectIndex = String(projects.indexOf(project) + 1).padStart(2, "0");
    const placeholder = `<div class="media-placeholder" role="img" aria-label="Media for ${project.name} will be added as development progresses"><span aria-hidden="true">MW—${projectIndex}</span><p>Project media<br>coming later</p></div>`;
    const artwork = `<figure class="project-artwork">${responsiveArtwork(project.artwork, { sizes: "(max-width: 480px) calc(100vw - 3rem), 432px" })}</figure>`;
    if (!page.html.includes(placeholder)) throw new Error(`Project page template is missing the media slot for ${project.slug}`);
    page.html = page.html.replace(placeholder, artwork);
  }

  if (project.developmentNote) {
    const genericNote = "This page reflects the project’s current public status. More detail, media, and relevant links will be added as the work is ready to share.";
    if (page.html.includes(genericNote)) page.html = page.html.replace(genericNote, project.developmentNote);
    else if (!page.html.includes(project.developmentNote)) throw new Error(`Project page template is missing the development note for ${project.slug}`);
  }
}
