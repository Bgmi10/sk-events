import type { Lang } from "@/lib/content";

export type SceneId = "wedding" | "corporate" | "concert";

export interface Scene {
  id: SceneId;
  /** Photo shown inside the arch (must exist in /public). */
  photo: string;
  alt: string;
  /** Section background morphs between these on every switch. */
  theme: { inner: string; mid: string; outer: string };
  /** Inline SVG (24x24, currentColor) used by the floating objects of this scene. */
  shapes: string[];
}

const petal = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5c4.6 4.6 6.6 9.4 0 21-6.6-11.6-4.6-16.4 0-21z"/></svg>`;
const ring = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><circle cx="12" cy="15.5" r="6.5"/><path d="M9 5.5 12 2l3 3.5-3 3.5z" fill="currentColor"/></svg>`;
const bloom = `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2.4"/><path opacity=".75" d="M12 2c2.2 2.6 2.2 5.4 0 8-2.2-2.6-2.2-5.4 0-8zm0 12c2.2 2.6 2.2 5.4 0 8-2.2-2.6-2.2-5.4 0-8zM2 12c2.6-2.2 5.4-2.2 8 0-2.6 2.2-5.4 2.2-8 0zm12 0c2.6-2.2 5.4-2.2 8 0-2.6 2.2-5.4 2.2-8 0z"/></svg>`;

const gem = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6z"/></svg>`;
const star = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.6 6.4L21 9.3l-5 4.4 1.5 6.8L12 17l-5.5 3.5L8 13.7 3 9.3l6.4-.9z"/></svg>`;
const hex = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 2l8.7 5v10L12 22l-8.7-5V7z"/><path d="M12 7l4.3 2.5v5L12 17l-4.3-2.5v-5z" fill="currentColor" opacity=".5"/></svg>`;

const note = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5V5l11-2.5v12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="6.5" cy="17.5" rx="3" ry="2.4"/><ellipse cx="17.5" cy="15" rx="3" ry="2.4"/></svg>`;
const spark = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1c.8 6.2 4.8 10.2 11 11-6.2.8-10.2 4.8-11 11-.8-6.2-4.8-10.2-11-11 6.2-.8 10.2-4.8 11-11z"/></svg>`;
const lens = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>`;

export const SCENES: Scene[] = [
  {
    id: "wedding",
    photo: "/images/sk-01.jpg",
    alt: "White arched wedding stage with chandeliers and hydrangeas",
    theme: { inner: "#5b2a3c", mid: "#241018", outer: "#0a0709" },
    shapes: [petal, ring, bloom],
  },
  {
    id: "corporate",
    photo: "/images/events/boston-scientific.jpg",
    alt: "Corporate gala stage at the Boston Scientific annual event",
    theme: { inner: "#17436b", mid: "#0c1c30", outer: "#05080f" },
    shapes: [gem, star, hex],
  },
  {
    id: "concert",
    photo: "/images/events/mehtab-virk.jpg",
    alt: "Mehtab Virk live concert stage in Dubai",
    theme: { inner: "#5a2379", mid: "#210f36", outer: "#080410" },
    shapes: [note, spark, lens],
  },
];

/** Floating objects: position inside the stage, size, depth layer and opacity. */
export const FLOATERS = [
  { top: 14, left: 8, size: 54, layer: "fg", o: 1 },
  { top: 70, left: 12, size: 38, layer: "bg", o: 0.55 },
  { top: 30, left: 24, size: 30, layer: "bg", o: 0.5 },
  { top: 82, left: 30, size: 64, layer: "fg", o: 0.95 },
  { top: 10, left: 38, size: 34, layer: "bg", o: 0.6 },
  { top: 18, left: 60, size: 62, layer: "fg", o: 1 },
  { top: 76, left: 58, size: 40, layer: "bg", o: 0.55 },
  { top: 44, left: 70, size: 30, layer: "bg", o: 0.5 },
  { top: 8, left: 84, size: 44, layer: "fg", o: 0.9 },
  { top: 62, left: 88, size: 70, layer: "fg", o: 1 },
  { top: 88, left: 78, size: 34, layer: "bg", o: 0.5 },
  { top: 52, left: 44, size: 26, layer: "bg", o: 0.4 },
] as const;

interface SceneCopy { label: string; sub: string; line: string }

export interface ShowcaseCopy {
  hint: string;
  badgeTitle: string;
  badgeSub: string;
  scenes: Record<SceneId, SceneCopy>;
}

export const showcaseCopy: Record<Lang, ShowcaseCopy> = {
  en: {
    hint: "Pick an event type",
    badgeTitle: "Trusted since 2012",
    badgeSub: "Dubai • Sharjah • All UAE",
    scenes: {
      wedding: { label: "Weddings", sub: "Stages, nikah, portraits", line: "Royal stages and timeless wedding films" },
      corporate: { label: "Corporate", sub: "Galas, launches, VIP", line: "Gala nights and brand moments, filmed end to end" },
      concert: { label: "Concerts", sub: "LED screens, live stream", line: "Live shows with SMD LED walls and multi-camera streams" },
    },
  },
  ar: {
    hint: "اختاروا نوع الفعالية",
    badgeTitle: "موثوقون منذ 2012",
    badgeSub: "دبي • الشارقة • كل الإمارات",
    scenes: {
      wedding: { label: "الأعراس", sub: "منصات ونكاح وبورتريه", line: "منصات ملكية وأفلام زفاف خالدة" },
      corporate: { label: "الشركات", sub: "حفلات وإطلاقات وVIP", line: "ليالي حفلات ولحظات علامات تجارية بتغطية متكاملة" },
      concert: { label: "الحفلات", sub: "شاشات LED وبث مباشر", line: "عروض حية بشاشات SMD LED وبث متعدد الكاميرات" },
    },
  },
};
