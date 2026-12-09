"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { CountUp } from "@/components/ui-bits";
import { IG_URL, content, type Lang } from "@/lib/content";
import { FLOATERS, SCENES, showcaseCopy, type SceneId } from "@/lib/showcase";
import { useShowcaseScene } from "@/hooks/useShowcaseScene";
import "./showcase.css";

export default function ShowcaseHero({ lang }: { lang: Lang }) {
  const t = content[lang];
  const sc = showcaseCopy[lang];
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<SceneId>("wedding");
  const [photo, setPhoto] = useState<SceneId>("wedding");

  const swapPhoto = useCallback((id: SceneId) => setPhoto(id), []);
  //@ts-ignore
  const { select } = useShowcaseScene(rootRef, swapPhoto);

  const onSelect = (id: SceneId) => {
    if (id === active) return;
    if (select(id)) setActive(id);
  };

  const current = SCENES.find((s) => s.id === photo) ?? SCENES[0];
  const first = SCENES[0];

  return (
    <section
      id="home"
      ref={rootRef}
      style={
        {
          "--bg-inner": first.theme.inner,
          "--bg-mid": first.theme.mid,
          "--bg-outer": first.theme.outer,
          background:
            "radial-gradient(circle at 50% 45%, var(--bg-inner) 0%, var(--bg-mid) 52%, var(--bg-outer) 100%)",
        } as React.CSSProperties
      }
      className="relative flex min-h-screen flex-col overflow-hidden pt-32"
    >
      {/* gold dust rising from the floor */}
      <div data-dust className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden />

      {/* background floaters (move opposite to the cursor) */}
      <div data-layer="bg" className="pointer-events-none absolute inset-0 z-0 text-gold-400" aria-hidden>
        {FLOATERS.map((f, i) =>
          f.layer === "bg" ? <Floater key={i} i={i} f={f} /> : null,
        )}
      </div>

      {/* centrepiece: arched photo frame that tilts toward the cursor */}
      <div className="sk-stage pointer-events-none absolute inset-0 z-10 flex items-center justify-center pt-20 [perspective:1400px]">
        <div data-arch-wrap className="sk-bob will-change-transform">
          <div
            data-arch
            className="relative h-[min(58vh,560px)] aspect-[3/4] will-change-transform [transform-style:preserve-3d] lg:h-[min(68vh,660px)]"
          >
            <div
              aria-hidden
              className="absolute inset-0 rounded-t-[999px] rounded-b-3xl border border-gold-500/30"
              style={{ transform: "translateZ(-70px) scale(1.07)" }}
            />
            <div
              aria-hidden
              className="absolute inset-0 rounded-t-[999px] rounded-b-3xl border border-gold-500/15"
              style={{ transform: "translateZ(-140px) scale(1.14)" }}
            />
            <div className="absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 border-gold-500/70 bg-dark-900 shadow-2xl shadow-black/60">
              <Image
                key={current.id}
                src={current.photo}
                alt={current.alt}
                fill
                priority
                sizes="(min-width: 1024px) 30vw, 70vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div data-glare className="absolute inset-0 mix-blend-soft-light" />
            </div>
          </div>
        </div>
      </div>

      {/* content row */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-stretch gap-10 px-4 pb-10 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
        <div className="flex flex-col justify-between gap-10 pt-[46vh] lg:max-w-[34rem] lg:pt-6">
          <div>
            <span className="mb-6 inline-flex rounded-full border border-gold-500/40 bg-black/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-400 backdrop-blur">
              {t.hero.badge}
            </span>
            <h1 className="sk-text-shadow mb-5 font-serif text-5xl font-bold leading-[0.95] text-white sm:text-6xl xl:text-7xl">
              {t.hero.title1}
              <br />
              <span className="gold-text-gradient italic">{t.hero.title2}</span>
            </h1>
            <p aria-live="polite" className="sk-text-shadow max-w-md text-base font-light leading-relaxed text-gray-200 sm:text-lg">
              {sc.scenes[active].line}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="gold-gradient rounded-full px-8 py-4 text-center text-sm font-bold uppercase tracking-wider text-black shadow-xl shadow-gold-500/20 transition hover:scale-105">
                {t.hero.plan}
              </a>
              <a href={IG_URL} target="_blank" rel="noreferrer" className="rounded-full border border-gray-500 bg-black/30 px-8 py-4 text-center text-sm uppercase tracking-wider text-white backdrop-blur-sm transition hover:border-gold-500">
                {t.hero.explore}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/30 bg-black/30 text-gold-500 backdrop-blur">
              <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3h12l4 6-10 12L2 9z" />
                <path d="M2 9h20M12 21 8 9l4-6 4 6z" />
              </svg>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-gray-300">{sc.badgeTitle}</p>
              <p className="text-sm font-semibold text-white">{sc.badgeSub}</p>
            </div>
          </div>
        </div>

        {/* scene picker */}
        <div className="flex flex-col justify-between gap-8 lg:w-[22rem] lg:items-end lg:pt-6">
          <div className="w-full">
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-gray-300 lg:text-end">{sc.hint}</p>
            <div role="group" aria-label={sc.hint} className="flex gap-3 lg:flex-col">
              {SCENES.map((s) => {
                const on = active === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onSelect(s.id)}
                    className={`group flex flex-1 items-center gap-4 rounded-2xl border bg-white/5 p-3 text-start backdrop-blur-md transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400 ${on ? "border-gold-500" : "border-white/10 hover:border-white/30"}`}
                  >
                    <span className="relative hidden h-20 w-14 shrink-0 overflow-hidden rounded-t-full rounded-b-lg border border-gold-500/40 sm:block">
                      <Image src={s.photo} alt="" fill sizes="56px" className="object-cover transition duration-500 group-hover:scale-110" />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-serif text-lg font-bold text-white">{sc.scenes[s.id].label}</span>
                      <span className="text-xs text-gray-300">{sc.scenes[s.id].sub}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden w-full grid-cols-2 gap-3 lg:grid">
            {t.hero.stats.slice(0, 2).map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur">
                <p className="font-serif text-3xl font-bold text-gold-500"><CountUp value={s.value} /></p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-gray-300">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* foreground floaters (move with the cursor, repelled by it) */}
      <div data-layer="fg" className="pointer-events-none absolute inset-0 z-30 text-gold-300" aria-hidden>
        {FLOATERS.map((f, i) =>
          f.layer === "fg" ? <Floater key={i} i={i} f={f} /> : null,
        )}
      </div>

      {/* blend into the next section */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-b from-transparent to-dark-800" />
    </section>
  );
}

function Floater({ i, f }: { i: number; f: (typeof FLOATERS)[number] }) {
  return (
    <div
      data-float
      data-o={f.o}
      className="sk-float absolute"
      style={{ top: `${f.top}%`, left: `${f.left}%`, width: f.size, height: f.size, opacity: f.o }}
      dangerouslySetInnerHTML={{ __html: SCENES[0].shapes[i % SCENES[0].shapes.length] }}
    />
  );
}
