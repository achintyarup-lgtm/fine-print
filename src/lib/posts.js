import { getCollection } from 'astro:content';

// All published stories, newest first. Bengali editions (slug ending "-bn")
// are folded into their English twin, which carries a `bn` link instead.
export async function getStories() {
  const all = await getCollection('blog', ({ data }) => !data.draft);
  const slugs = new Set(all.map((p) => p.slug));
  return all
    .filter((p) => !p.slug.endsWith('-bn'))
    .map((p) => ({ ...p, bn: slugs.has(`${p.slug}-bn`) ? `${p.slug}-bn` : null }))
    .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
}

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

// Standfirsts may mark words as bold with **double asterisks**.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const dekHtml = (s = '') => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
export const dekText = (s = '') => s.replace(/\*\*(.+?)\*\*/g, '$1');
