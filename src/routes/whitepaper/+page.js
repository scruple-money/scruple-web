import { parseDoc } from '$lib/markdown.js';
import md from '$lib/content/whitepaper.md?raw';

export function load() {
  return parseDoc(md, { numbered: true });
}
