import media from '../data/media.json';
import fitness from '../data/fitness.json';

type Entry = { src: string; w: number; h: number; color: string };
const m = media as Record<string, Entry>;

export function img(key: string) {
  const e = m[key];
  if (!e) throw new Error(`media key not found: ${key} (run npm run media)`);
  const w = (v: number) => Math.min(v, e.w);
  return {
    src: `/media/${key}-800.webp`,
    srcset: `/media/${key}-480.webp ${w(480)}w, /media/${key}-800.webp ${w(800)}w, /media/${key}-1600.webp ${w(1600)}w`,
    large: `/media/${key}-1600.webp`,
    w: e.w, h: e.h, color: e.color,
  };
}

/** Every photo in a series folder, sorted by file name. */
export function seriesPhotos(dir: string) {
  return Object.keys(m)
    .filter((k) => k.startsWith(`photography/${dir}/`))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .map((k) => ({ key: k, ...img(k) }));
}

/** Visible text must not carry em or en dashes; data feeds sometimes do. */
export const clean = (s: string) =>
  s.replace(/\s*[—]\s*/g, ', ').replace(/(\d)\s*[–]\s*(\d)/g, '$1 to $2').replace(/\s*–\s*/g, ', ');

/* ---------- Fitness feed helpers ---------- */
export type Activity = (typeof fitness.recentActivities)[number];
export const latestRoute = () => fitness.recentActivities.find((a) => a.route && a.route.d) as Activity & { route: { d: string; sx: number; sy: number; ex: number; ey: number } } | undefined;

export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return new Date(iso).toLocaleDateString('en-CA', { ...opts, timeZone: 'UTC' });
}
export function fmtDuration(raw: number) {
  const sec = Math.round(raw);
  const h = Math.floor(sec / 3600), mm = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? `${h}:${String(mm).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${mm}:${String(s).padStart(2, '0')}`;
}
export const n = (v: number | string, d = 0) => Number(v).toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
export { fitness };
