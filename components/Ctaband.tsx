"use client";
import { Spotlight } from "@/components/ui/spotlight-new";
import { content, waLink, type Lang } from "@/lib/content";
import { extra } from "@/lib/extra";

export function CtaBand({ lang }: { lang: Lang }) {
  const f = extra[lang].final;
  return (
    <section className="relative overflow-hidden bg-dark-800 py-24 text-center">
      <Spotlight gradientFirst="radial-gradient(68% 69% at 55% 31%, hsla(46,65%,62%,.12) 0, hsla(46,65%,48%,.03) 50%, transparent 80%)" />
      <div className="relative mx-auto max-w-3xl px-4">
        <h2 className="font-serif text-3xl font-bold text-white sm:text-5xl">{f.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">{f.sub}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#contact" className="gold-gradient rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wider text-black">{f.cta}</a>
          <a href={waLink(content[lang].hero.waText)} className="rounded-full border border-gold-500/60 px-8 py-4 text-sm font-semibold text-gold-400 hover:bg-gold-500 hover:text-black">{content[lang].contact.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}

// Mobile-only bar, like the sticky join bar on Hustlers University
export function StickyCta({ lang }: { lang: Lang }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-500/30 bg-black/90 p-3 backdrop-blur md:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
      <a href={waLink(content[lang].hero.waText)} className="gold-gradient block rounded-full py-3 text-center text-sm font-bold text-black">{extra[lang].sticky}</a>
    </div>
  );
}