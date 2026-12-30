import { readFileSync } from 'node:fs';

const homepage = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

const extractShell = (tag, attribute) => {
  const match = homepage.match(new RegExp(`<${tag}\\b[^>]*\\b${attribute}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`));
  if (!match) {
    throw new Error(`Homepage ${tag} with ${attribute} was not found`);
  }
  return match[0];
};

const header = extractShell('header', 'data-site-header');
const footer = extractShell('footer', 'data-site-footer');

const resolveLinks = (markup, rootPath) => markup
  .replace(/(href|src)="\.\//g, `$1="${rootPath}`)
  .replace(/href="#([^"]+)"/g, `href="${rootPath}#$1"`);

export const buildHeader = (rootPath, { blogsCurrent = false } = {}) => {
  let markup = resolveLinks(header, rootPath)
    .replace(/ data-modal-open="[^"]*"/g, '')
    .replace(/ data-modal-return-focus="[^"]*"/g, '')
    .replace(/ aria-controls="community-links-modal"/g, '');

  if (blogsCurrent) {
    markup = markup.replace(`href="${rootPath}blogs/"`, `href="${rootPath}blogs/" aria-current="page"`);
  }
  return markup;
};

export const buildFooter = (rootPath, emailId = 'footer-email') => resolveLinks(footer, rootPath)
  .replaceAll('footer-email', emailId);
