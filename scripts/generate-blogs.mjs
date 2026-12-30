import fs from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import { getValidatedBlogSources, slugify } from './blogs-content.mjs';
import { buildHeader, buildFooter } from './page-shell.mjs';

const projectRoot = process.cwd();
const blogsDir = path.join(projectRoot, 'blogs');
const publicDataDir = path.join(projectRoot, 'public', 'data', 'blogs');
const publicDataIndexFile = path.join(projectRoot, 'public', 'data', 'blogs-index.json');
const sitemapFile = path.join(projectRoot, 'public', 'sitemap.xml');

const site = {
  title: 'HackUnion',
  description: 'A builder-first technology community for developers, designers, AI engineers, founders, and open source contributors.',
  baseUrl: 'https://hackunion.in/'
};

const fallbackSocialImage = 'assets/og/hackunion-default.webp';

const defaultCategories = [
  'Builder Stories',
  'Community',
  'Career & Growth',
  'Events & Experiences',
  'Build & Ship',
  'Open Source',
  'AI & Technology'
];

const staticSitemapRoutes = [
  '',
  'about/',
  'openbuildweek/',
  'copilot-dev-days/',
  'copilot-dev-days/1.0/',
  'copilot-dev-days/2.0/',
  'obw/',
  'brand-kit/',
  'organizers/',
  'socials/',
  'projects/',
  'projects/shiplog-studio/',
  'projects/mentor-match-ai/',
  'projects/obw-cli/',
  'projects/builder-ops-console/',
  'projects/campus-checkin-mobile/',
  'projects/lablink-sensor-kit/',
  'projects/community-resource-map/',
  'projects/issue-to-pr-assistant/',
  'certificates/',
  'certificate/',
  'coc/',
  'blogs/'
];

const ensureDir = (dirPath) => {
  fs.mkdirSync(dirPath, { recursive: true });
};

const cleanAssetPath = (value = '') => String(value)
  .trim()
  .replace(/^\.\//, '')
  .replace(/^\//, '');

const estimateReadingTime = (markdownBody) => {
  const words = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
};

const stripLeadingH1 = (html) => html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i, '');

const preprocessEmbeds = (markdown) => markdown.replace(/@\[youtube\]\(([^)]+)\)/g, (_, rawUrl) => {
  const input = rawUrl.trim();
  const idMatch = input.match(/[?&]v=([a-zA-Z0-9_-]{6,})/) || input.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  const videoId = idMatch ? idMatch[1] : input;
  const src = `https://www.youtube.com/embed/${videoId}`;

  return `\n<div class="blog-prose__video"><iframe src="${src}" title="YouTube video player" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>\n`;
});

const markdown = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: false
});

markdown.renderer.rules.image = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const src = token.attrGet('src') || '';
  const title = token.attrGet('title');
  const alt = self.renderInlineAsText(token.children || [], options, env);
  const escapedAlt = markdown.utils.escapeHtml(alt);
  const escapedSrc = markdown.utils.escapeHtml(src);

  if (!title) {
    return `<img src="${escapedSrc}" alt="${escapedAlt}" loading="lazy" decoding="async" />`;
  }

  const escapedCaption = markdown.utils.escapeHtml(title);
  return `<figure class="blog-prose__figure"><img src="${escapedSrc}" alt="${escapedAlt}" loading="lazy" decoding="async" /><figcaption>${escapedCaption}</figcaption></figure>`;
};

markdown.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const level = Number(token.tag.replace('h', ''));
  const textToken = tokens[idx + 1];
  const headingText = textToken?.content || '';
  const id = slugify(headingText);

  token.attrSet('id', id);

  if (level === 2 || level === 3) {
    env.toc = env.toc || [];
    env.toc.push({ id, title: headingText, level });
  }

  return self.renderToken(tokens, idx, options);
};

const readBlogPosts = () => {
  const sources = getValidatedBlogSources({ strictAssets: true });

  return sources.map((source) => {
    const env = { toc: [] };
    const html = markdown.render(preprocessEmbeds(source.markdownContent), env);
    const contentHtml = stripLeadingH1(html);

    const readingTime = source.readingTime || estimateReadingTime(source.markdownContent);

    return {
      id: source.id,
      slug: source.slug,
      title: source.title,
      excerpt: source.excerpt,
      seoTitle: source.seoTitle,
      metaDescription: source.metaDescription,
      category: source.category,
      tags: source.tags,
      comingSoon: source.comingSoon,
      featured: source.featured,
      readingTime,
      contentHtml,
      toc: env.toc,
      coverImage: cleanAssetPath(source.coverImage),
      coverImageAlt: source.coverImageAlt,
      coverImagePosition: source.coverImagePosition,
      coverImageFit: source.coverImageFit,
      author: source.author,
      publishedDateISO: source.publishedDateISO,
      updatedDateISO: source.updatedDateISO,
      publishedDateLabel: source.publishedDateLabel,
      updatedDateLabel: source.updatedDateLabel
    };
  }).sort((a, b) => new Date(b.publishedDateISO).getTime() - new Date(a.publishedDateISO).getTime());
};

const toCanonical = (routePath) => new URL(routePath, site.baseUrl).href;

const renderTagLinks = (tags, prefix) => tags.map((tag) => (
  `<a class="blog-tag" href="${prefix}?tag=${encodeURIComponent(tag)}">${tag}</a>`
)).join('');

const renderAuthorSocials = (socials) => {
  if (!socials.length) {
    return '';
  }

  return `<div class="blog-author__socials" aria-label="Author social links">${socials.map((item) => (
    `<a href="${item.href}" target="_blank" rel="noopener noreferrer" aria-label="${item.label}"><span data-lucide="${item.icon}"></span></a>`
  )).join('')}</div>`;
};

const renderToc = (toc) => {
  if (!toc.length) {
    return '<p class="blog-toc__empty">No sections available.</p>';
  }

  return `<ol class="blog-toc__list">${toc.map((item) => (
    `<li class="blog-toc__item blog-toc__item--level-${item.level}"><a href="#${item.id}">${item.title}</a></li>`
  )).join('')}</ol>`;
};

const renderRelatedCards = (related) => related.map((post) => `
<article class="card blog-related-card" data-hover="card">
  <a class="blog-related-card__media blog-image-holder" style="--blog-image-ratio: 16 / 10; --blog-image-position: ${post.coverImagePosition};" href="../${post.slug}/" aria-label="Read ${post.title}">
    <img src="../../${post.coverImage}" alt="${post.coverImageAlt}" loading="lazy" decoding="async" />
  </a>
  <div class="blog-related-card__body">
    <p class="blog-chip">${post.category}</p>
    <h3><a href="../${post.slug}/">${post.title}</a></h3>
    <p>${post.excerpt}</p>
    <div class="blog-meta blog-meta--compact">
      <span>${post.author.name}</span>
      <span>${post.publishedDateLabel}</span>
      <span>${post.readingTime}</span>
    </div>
  </div>
</article>
`).join('');

const renderComingSoon = (post) => `
<section class="blog-coming-soon card" aria-labelledby="coming-soon-title">
  <h2 id="coming-soon-title">Article coming soon</h2>
  <p>${post.title} is scheduled for publication. Check back soon for the full article.</p>
</section>`;

const renderMobileNextLink = (post) => {
  if (!post) {
    return '<p class="blog-nav-link blog-nav-link--disabled">No next article yet.</p>';
  }

  return `<a class="blog-nav-link" href="../${post.slug}/"><span>Next Article</span><strong>${post.title}</strong></a>`;
};

const renderIndexHtml = () => {
  const title = 'HackUnion Blogs | Stories, Ideas & Insights';
  const description = 'Stories from builders, lessons from the community, practical guides, and ideas shaping technology.';
  const canonical = toCanonical('blogs/');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${description}" />
    <meta name="theme-color" content="#ffffff" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${toCanonical('og/hackunion-home.svg')}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${toCanonical('og/hackunion-home.svg')}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&amp;family=Manrope:wght@400;500;700;800&amp;display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../styles/site.css" />
    <link rel="manifest" href="../manifest.webmanifest" />
    <link rel="icon" href="../favicon_io/HU/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="../favicon_io/HU/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="../favicon_io/HU/favicon-16x16.png" />
    <title>${title}</title>
  </head>
  <body
    class="hu-page hu-foundation blogs-page"
    data-page="blogs-index"
    data-seo-title="${title}"
    data-seo-description="${description}"
    data-seo-image="${toCanonical('og/hackunion-home.svg')}"
    data-seo-url="${canonical}"
    data-blog-index-path="../data/blogs-index.json"
    data-blog-root-path="../"
  >
    <a class="skip-link" href="#main-content">Skip to content</a>
    <div class="site-shell">
      ${buildHeader('../', { blogsCurrent: true })}

      <main id="main-content" class="site-main blogs-main">
        <section class="hero section blogs-hero" aria-labelledby="blogs-hero-title">
          <div class="hero__backdrop" aria-hidden="true"></div>
          <div class="container container--wide blogs-hero__inner">
            <div class="blogs-hero__intro stack stack--lg" data-animate="fade-up">
              <p class="eyebrow hero__eyebrow">BLOG</p>
              <h1 id="blogs-hero-title" class="hero__title">Stories, ideas &amp; insights from HackUnion.</h1>
              <p class="hero__text">Stories from builders, lessons from the community, practical guides, and ideas shaping technology.</p>
              <p class="blogs-hero__meta" aria-label="Blog publication metadata">
                <span>12+ STORIES</span>
                <span aria-hidden="true">&middot;</span>
                <span>6 CATEGORIES</span>
                <span aria-hidden="true">&middot;</span>
                <span>BUILDER-FIRST</span>
              </p>
            </div>

            <aside class="blogs-hero__network card" aria-label="HackUnion stories network visual" data-animate="fade-left">
              <p class="blogs-hero__network-kicker">SYSTEM / OPEN KNOWLEDGE</p>
              <p class="blogs-hero__network-metric blogs-hero__network-metric--stories">STORIES / 12+</p>
              <p class="blogs-hero__network-metric blogs-hero__network-metric--categories">CATEGORIES / 06</p>

              <svg class="blogs-hero__network-svg" viewBox="0 0 420 300" aria-hidden="true" focusable="false">
                <g class="blogs-hero__network-lines">
                  <path d="M96 154 L146 96 L250 84 L320 148 L268 224 L154 212 Z"></path>
                  <path d="M146 96 L210 156 L268 224"></path>
                  <path d="M96 154 L210 156 L320 148"></path>
                  <path d="M154 212 L210 156 L250 84"></path>
                </g>
                <g class="blogs-hero__network-rings">
                  <circle cx="146" cy="96" r="9"></circle>
                  <circle cx="250" cy="84" r="8"></circle>
                  <circle cx="320" cy="148" r="9"></circle>
                  <circle cx="268" cy="224" r="9"></circle>
                  <circle cx="154" cy="212" r="9"></circle>
                </g>
                <g class="blogs-hero__network-nodes">
                  <circle class="blogs-hero__network-node blogs-hero__network-node--build" cx="146" cy="96" r="4"></circle>
                  <circle class="blogs-hero__network-node blogs-hero__network-node--learn" cx="250" cy="84" r="4"></circle>
                  <circle class="blogs-hero__network-node blogs-hero__network-node--share" cx="320" cy="148" r="4"></circle>
                  <circle class="blogs-hero__network-node blogs-hero__network-node--collaborate" cx="268" cy="224" r="4"></circle>
                  <circle class="blogs-hero__network-node blogs-hero__network-node--ship" cx="154" cy="212" r="4"></circle>
                </g>
              </svg>

              <div class="blogs-hero__network-core">
                <p class="blogs-hero__network-title">HACKUNION / STORIES</p>
                <p class="blogs-hero__network-flow">IDEA -&gt; BUILD -&gt; LEARN -&gt; SHARE</p>
              </div>

              <ul class="blogs-hero__network-tags" aria-hidden="true">
                <li class="blogs-hero__network-tag blogs-hero__network-tag--builders">BUILDER STORIES</li>
                <li class="blogs-hero__network-tag blogs-hero__network-tag--community">COMMUNITY</li>
                <li class="blogs-hero__network-tag blogs-hero__network-tag--build">BUILD &amp; SHIP</li>
                <li class="blogs-hero__network-tag blogs-hero__network-tag--source">OPEN SOURCE</li>
                <li class="blogs-hero__network-tag blogs-hero__network-tag--events">EVENTS &amp; EXPERIENCES</li>
              </ul>

              <span class="blogs-hero__network-signal" aria-hidden="true"></span>
            </aside>
          </div>
        </section>

        <section class="section blogs-featured" aria-labelledby="blogs-featured-title">
          <div class="container container--wide">
            <div class="section-header" data-animate="fade-up">
              <p class="section-header__eyebrow">Featured</p>
              <h2 id="blogs-featured-title" class="section-header__title">Interledger Technology: Rethinking the Future of Global Payments</h2>
            </div>
            <div data-blog-featured></div>
          </div>
        </section>

        <section class="section section--compact blogs-discovery" aria-label="Search and filter blog articles">
          <div class="container container--wide">
            <form class="blogs-controls card" role="search" aria-label="Search HackUnion blogs" data-animate="fade-up">
              <div class="blogs-controls__field blogs-controls__field--search">
                <label class="blogs-controls__search-label" for="blog-search-input">Search articles</label>
                <input id="blog-search-input" class="blogs-controls__search" type="search" placeholder="Search articles..." data-blog-search />
              </div>

              <div class="blogs-controls__categories" data-blog-categories role="group" aria-label="Filter by category"></div>
              <p class="blogs-controls__result" data-blog-result-text aria-live="polite"></p>
            </form>
          </div>
        </section>

        <section class="section blogs-grid-section" aria-labelledby="blogs-grid-title">
          <div class="container container--wide">
            <div class="section-header" data-animate="fade-up">
              <p class="section-header__eyebrow">Latest Stories</p>
              <h2 id="blogs-grid-title" class="section-header__title">Latest stories</h2>
            </div>
            <div class="blogs-grid" data-blog-grid data-stagger></div>
            <div class="blogs-empty card" data-blog-empty hidden>
              <h3>No articles found.</h3>
              <p>Try a different search or category.</p>
            </div>
          </div>
        </section>
      </main>

      ${buildFooter('../', 'blog-index-email')}
    </div>

    <script type="module" src="../src/scripts/main.js"></script>
  </body>
</html>`;
};

const renderArticleHtml = (post, context) => {
  const title = post.seoTitle || `${post.title} | HackUnion Blog`;
  const description = post.metaDescription || post.excerpt;
  const canonicalPath = `blogs/${post.slug}/`;
  const canonical = toCanonical(canonicalPath);
  const ogImage = toCanonical(post.coverImage || fallbackSocialImage);
  const prevLink = context.previous
    ? `<a class="blog-nav-link" href="../${context.previous.slug}/"><span>Previous Article</span><strong>${context.previous.title}</strong></a>`
    : '<span class="blog-nav-link blog-nav-link--disabled" aria-disabled="true"><span>Previous Article</span><strong>None</strong></span>';
  const nextLink = context.next
    ? `<a class="blog-nav-link" href="../${context.next.slug}/"><span>Next Article</span><strong>${context.next.title}</strong></a>`
    : '<span class="blog-nav-link blog-nav-link--disabled" aria-disabled="true"><span>Next Article</span><strong>None</strong></span>';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    image: [ogImage],
    author: {
      '@type': 'Person',
      name: post.author.name,
      description: post.author.bio,
      image: toCanonical(post.author.image)
    },
    publisher: {
      '@type': 'Organization',
      name: site.title,
      url: site.baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: toCanonical('Images/HackUnion-Logo.png')
      }
    },
    datePublished: post.publishedDateISO,
    dateModified: post.updatedDateISO,
    mainEntityOfPage: canonical,
    url: canonical,
    articleSection: post.category,
    keywords: post.tags.join(', ')
  };

  const authorSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: post.author.name,
    description: post.author.bio,
    image: toCanonical(post.author.image),
    url: canonical
  };

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${description}" />
    <meta name="theme-color" content="#ffffff" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="HackUnion" />
    <meta property="article:published_time" content="${post.publishedDateISO}" />
    <meta property="article:modified_time" content="${post.updatedDateISO}" />
    <meta property="article:author" content="${post.author.name}" />
    <meta property="article:section" content="${post.category}" />
    ${post.tags.map((tag) => `<meta property="article:tag" content="${tag}" />`).join('\n    ')}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImage}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&amp;family=Manrope:wght@400;500;700;800&amp;display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../../styles/site.css" />
    <link rel="manifest" href="../../manifest.webmanifest" />
    <link rel="icon" href="../../favicon_io/HU/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="../../favicon_io/HU/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="../../favicon_io/HU/favicon-16x16.png" />
    <title>${title}</title>
    <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(authorSchema)}</script>
  </head>
  <body
    class="hu-page hu-foundation blogs-page blogs-page--article"
    data-page="blogs-article"
    data-seo-title="${title}"
    data-seo-description="${description}"
    data-seo-image="${ogImage}"
    data-seo-url="${canonical}"
  >
    <a class="skip-link" href="#main-content">Skip to content</a>
    <div class="site-shell">
      ${buildHeader('../../', { blogsCurrent: true })}

      <main id="main-content" class="site-main blog-article-main">
        <article class="section blog-article" aria-labelledby="blog-title">
          <div class="container container--wide blog-article__layout">
            <aside class="blog-sidebar" aria-label="Article tools" data-animate="fade-right">
              <div class="card blog-sidebar__card blog-toc">
                <h2>Table of Contents</h2>
                ${renderToc(post.toc)}
              </div>

              <details class="card blog-sidebar__card blog-toc-mobile">
                <summary>Table of Contents</summary>
                ${renderToc(post.toc)}
              </details>

              <section class="blog-related blog-related--sidebar blog-sidebar__card" aria-labelledby="keep-reading-title">
                <div class="section-header">
                  <p class="section-header__eyebrow">Keep Reading</p>
                  <h2 id="keep-reading-title" class="section-header__title">Keep Reading</h2>
                </div>
                <div class="blog-related__grid" data-stagger>
                  ${renderRelatedCards(context.related)}
                </div>
              </section>
            </aside>

            <div class="blog-article__content">
              <a class="blog-back-link" href="../" aria-label="Back to blogs">Back to Blogs</a>

              <header class="blog-article__header" data-animate="fade-up">
                <p class="blog-article__eyebrow">HackUnion Engineering Journal</p>
                <div class="blog-article__kicker">
                  <p class="blog-chip">${post.category}</p>
                  <p class="blog-article__reading-time">${post.readingTime}</p>
                </div>
                <h1 id="blog-title">${post.title}</h1>
                <p class="blog-article__excerpt">${post.excerpt}</p>

                <div class="blog-meta">
                  <img class="blog-meta__author-image" src="../../${post.author.image}" alt="${post.author.name}" loading="lazy" decoding="async" />
                  <div class="blog-meta__author-copy">
                    <p class="blog-meta__author-name">${post.author.name}</p>
                    <p class="blog-meta__author-detail">Published ${post.publishedDateLabel} · Updated ${post.updatedDateLabel}</p>
                  </div>
                </div>

                <div class="blog-article__tags" aria-label="Article tags">${renderTagLinks(post.tags, '../')}</div>
              </header>

              <figure class="blog-article__cover blog-image-holder card" data-animate="zoom" style="--blog-image-position: ${post.coverImagePosition}; --blog-image-fit: ${post.coverImageFit};">
                <img src="../../${post.coverImage}" alt="${post.coverImageAlt}" loading="eager" decoding="async" />
              </figure>

              ${post.comingSoon
    ? renderComingSoon(post)
    : `<div class="blog-prose" data-animate="fade-up">\n                ${post.contentHtml}\n              </div>`}

              <nav class="blog-article__mobile-next" aria-label="Next article">
                ${renderMobileNextLink(context.previous || context.next)}
              </nav>

              <nav class="blog-article__pager" aria-label="Article pagination">
                ${prevLink}
                ${nextLink}
              </nav>

              <section class="blog-author card" aria-labelledby="author-section-title">
                <img class="blog-author__photo" src="../../${post.author.image}" alt="${post.author.name}" loading="lazy" decoding="async" />
                <div>
                  <h2 id="author-section-title">About the author</h2>
                  <p class="blog-author__name">${post.author.name}</p>
                  <p class="blog-author__bio">${post.author.bio}</p>
                  ${renderAuthorSocials(post.author.socials)}
                </div>
              </section>
            </div>
          </div>
        </article>
      </main>

      ${buildFooter('../../', `blog-article-email-${post.slug}`)}
    </div>

    <script type="module" src="../../src/scripts/main.js"></script>
  </body>
</html>`;
};

const clearGeneratedBlogRoutes = (validSlugs) => {
  ensureDir(blogsDir);

  const children = fs.readdirSync(blogsDir, { withFileTypes: true });
  for (const entry of children) {
    if (!entry.isDirectory()) {
      continue;
    }

    if (!validSlugs.includes(entry.name)) {
      fs.rmSync(path.join(blogsDir, entry.name), { recursive: true, force: true });
    }
  }
};

const scoreRelated = (source, candidate) => {
  let score = 0;

  if (source.category === candidate.category) {
    score += 3;
  }

  const sourceTags = new Set(source.tags.map((tag) => tag.toLowerCase()));
  for (const tag of candidate.tags) {
    if (sourceTags.has(tag.toLowerCase())) {
      score += 1;
    }
  }

  return score;
};

const render = () => {
  const posts = readBlogPosts();

  if (!posts.length) {
    throw new Error('No blog posts found in content/blogs');
  }

  ensureDir(blogsDir);
  ensureDir(publicDataDir);

  const featured = posts.find((post) => post.featured) || posts[0];
  const categories = [...defaultCategories];

  for (const post of posts) {
    if (!categories.includes(post.category)) {
      categories.push(post.category);
    }
  }

  clearGeneratedBlogRoutes(posts.map((post) => post.slug));

  const indexPayload = {
    generatedAt: new Date().toISOString(),
    featuredSlug: featured.slug,
    categories,
    posts: posts.map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      tags: post.tags,
      coverImage: post.coverImage,
      coverImageAlt: post.coverImageAlt,
      coverImagePosition: post.coverImagePosition,
      coverImageFit: post.coverImageFit,
      author: {
        name: post.author.name,
        image: post.author.image
      },
      publishedDateISO: post.publishedDateISO,
      publishedDateLabel: post.publishedDateLabel,
      updatedDateISO: post.updatedDateISO,
      updatedDateLabel: post.updatedDateLabel,
      readingTime: post.readingTime,
      comingSoon: post.comingSoon,
      featured: post.featured
    }))
  };

  fs.writeFileSync(publicDataIndexFile, `${JSON.stringify(indexPayload, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(blogsDir, 'index.html'), renderIndexHtml(), 'utf8');

  posts.forEach((post, index) => {
    const previous = index < posts.length - 1 ? posts[index + 1] : null;
    const next = index > 0 ? posts[index - 1] : null;

    const related = posts
      .filter((candidate) => candidate.slug !== post.slug)
      .map((candidate) => ({ candidate, score: scoreRelated(post, candidate) }))
      .sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }

        return new Date(b.candidate.publishedDateISO).getTime() - new Date(a.candidate.publishedDateISO).getTime();
      })
      .slice(0, 3)
      .map((entry) => entry.candidate);

    const pageDir = path.join(blogsDir, post.slug);
    ensureDir(pageDir);
    fs.writeFileSync(path.join(pageDir, 'index.html'), renderArticleHtml(post, { previous, next, related }), 'utf8');
  });

  const blogRouteEntries = posts.map((post) => `  <url>\n    <loc>${toCanonical(`blogs/${post.slug}/`)}</loc>\n    <lastmod>${post.updatedDateISO.slice(0, 10)}</lastmod>\n  </url>`).join('\n');
  const staticEntries = staticSitemapRoutes.map((route) => `  <url>\n    <loc>${toCanonical(route)}</loc>\n  </url>`).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticEntries}
${blogRouteEntries}
</urlset>
`;

  fs.writeFileSync(sitemapFile, sitemapXml, 'utf8');

  console.log(`Generated ${posts.length} blog pages, index data, and sitemap entries.`);
};

render();
