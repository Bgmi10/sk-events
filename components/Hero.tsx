"use client";
import Image from "next/image";
import { Spotlight } from "@/components/ui/spotlight-new"; // npx shadcn@latest add @aceternity/spotlight-new
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"; // npx shadcn@latest add @aceternity/text-generate-effect
import { CountUp, Marquee } from "@/components/ui-bits";
import { HERO_IMAGE, IG_URL, content, type Lang } from "@/lib/content";

const gold = (a: number) => `radial-gradient(50% 50% at 50% 50%, hsla(46,65%,62%,${a}) 0, hsla(46,65%,48%,.02) 80%, transparent 100%)`;

export default function Hero({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-32">
      <div className="absolute inset-0 z-0">
        <Image src={HERO_IMAGE.src} alt={HERO_IMAGE.alt} fill priority sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-dark-900/60" />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(212,175,55,.25)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      </div>
      <Spotlight gradientFirst={gold(0.16)} gradientSecond={gold(0.1)} gradientThird={gold(0.06)} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="mb-6 inline-flex rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-400">{t.hero.badge}</span>
        <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
          {t.hero.title1}<br /><span className="gold-text-gradient italic">{t.hero.title2}</span>
        </h1>
        <div className="mx-auto mb-10 max-w-2xl text-gray-300">
          <TextGenerateEffect key={lang} words={t.hero.sub} className="text-base font-light leading-relaxed sm:text-lg" />
        </div>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#contact" className="gold-gradient w-full rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wider text-black shadow-xl shadow-gold-500/20 transition hover:scale-105 sm:w-auto">{t.hero.plan}</a>
          <a href={IG_URL} target="_blank" rel="noreferrer" className="w-full rounded-full border border-gray-600 bg-dark-800/50 px-8 py-4 text-sm uppercase tracking-wider text-white backdrop-blur-sm transition hover:border-gold-500 sm:w-auto">{t.hero.explore}</a>
        </div>
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {t.hero.stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-gray-800 bg-dark-800/60 p-5 backdrop-blur">
              <h3 className="font-serif text-3xl font-bold text-gold-500 sm:text-4xl"><CountUp value={s.value} /></h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-14 border-y border-gray-800/80 bg-dark-900/60 py-4 backdrop-blur">
        <Marquee seconds={30}>
          {t.services.items.map((s) => (
            <span key={s.title} className="whitespace-nowrap rounded-full border border-gold-500/30 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-gold-400">{s.title}</span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}