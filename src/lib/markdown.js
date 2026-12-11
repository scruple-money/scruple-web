import { marked } from 'marked';

marked.setOptions({
  gfm: true,
  breaks: false,
  headerIds: false,
  mangle: false
});

function plain(html) {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

/**
 * Render a trusted markdown document and build a table of contents.
 * `numbered` adds § section labels to headings; `dropTitle` removes a leading H1.
 */
export function parseDoc(md, { numbered = false, dropTitle = false } = {}) {
  let source = md.replace(/\r\n/g, '\n');

  if (dropTitle) {
    source = source.replace(/^#\s+[^\n]*\n+/, '');
  }

  const toc = [];
  let h2 = 0;
  let h3 = 0;

  let html = marked.parse(source);

  html = html.replace(/<h([123])>([\s\S]*?)<\/h\1>/g, (full, level, inner) => {
    const text = plain(inner);

    if (level === '1') {
      return `<h1 id="doc-title">${inner}</h1>`;
    }

    if (level === '2') {
      h2 += 1;
      h3 = 0;
      const num = String(h2).padStart(2, '0');
      const id = `section-${h2}`;
      toc.push({ level: 2, num, text, id });
      const label = numbered ? `<span class="sec-no">§ ${num}</span>` : '';
      return `<h2 id="${id}" class="toc-anchor">${label}${inner}</h2>`;
    }

    h3 += 1;
    const num = `${h2}.${h3}`;
    const id = `section-${h2}-${h3}`;
    toc.push({ level: 3, num, text, id });
    const label = numbered ? `<span class="sec-no">${num}</span>` : '';
    return `<h3 id="${id}" class="toc-anchor">${label}${inner}</h3>`;
  });

  html = html.replace(/<table>([\s\S]*?)<\/table>/g, '<div class="table-wrap"><table>$1</table></div>');

  return { html, toc };
}
