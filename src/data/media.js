import captions from './photos.json';
const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const byName = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.split('/').pop().replace(/\.\w+$/, ''), v]));

export const photo = (slug, n = 1) => byName[`${slug}-${n}`];
export const caption = (slug, n = 1) => captions[slug]?.[n - 1]?.[1] ?? slug;

// Sized versions for React components, which cannot use <Image>.
import { getImage } from 'astro:assets';
export async function responsive(slug, n = 1, widths = [480, 800, 1200]) {
  const src = photo(slug, n);
  if (!src) return null;
  const ws = [...new Set(widths.map((w) => Math.min(w, src.width)))];
  const imgs = await Promise.all(ws.map((w) => getImage({ src, width: w, format: 'webp', quality: 72 })));
  return { src: imgs.at(-1).src, srcSet: imgs.map((im, i) => `${im.src} ${ws[i]}w`).join(', '), alt: caption(slug, n) };
}
