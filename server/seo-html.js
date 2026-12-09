// Renders the per-route <head> tags into the built index.html between the
// <!--seo:start--> and <!--seo:end--> markers. Shared by the Express production
// server (server/index.js) and the build step (scripts/prerender.js).
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/\n/g, '&#10;');

export function seoTags(meta) {
  const tags = [`<title>${esc(meta.title)}</title>`];
  const social = meta.ogDescription || meta.description;
  if (meta.description) tags.push(`<meta name="description" content="${esc(meta.description)}" />`);
  if (meta.noindex) tags.push('<meta name="robots" content="noindex" />');
  if (meta.canonical) {
    tags.push(`<link rel="canonical" href="${esc(meta.canonical)}" />`);
    tags.push(`<meta property="og:url" content="${esc(meta.canonical)}" />`);
  }
  tags.push(`<meta property="og:title" content="${esc(meta.title)}" />`);
  tags.push(`<meta name="twitter:title" content="${esc(meta.title)}" />`);
  if (social) {
    tags.push(`<meta property="og:description" content="${esc(social)}" />`);
    tags.push(`<meta name="twitter:description" content="${esc(social)}" />`);
  }
  return tags;
}

export function renderSeoHtml(template, meta) {
  if (!/<!--seo:start-->[\s\S]*?<!--seo:end-->/.test(template)) throw new Error('index.html is missing the <!--seo:start--> / <!--seo:end--> markers');
  return template.replace(
    /<!--seo:start-->[\s\S]*?<!--seo:end-->/,
    `<!--seo:start-->\n    ${seoTags(meta).join('\n    ')}\n    <!--seo:end-->`,
  );
}
