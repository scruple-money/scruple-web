import { parseDoc } from '$lib/markdown.js';
import md from '$lib/content/spec.md?raw';

export function load() {
  return parseDoc(md, { numbered: false, dropTitle: true });
}
