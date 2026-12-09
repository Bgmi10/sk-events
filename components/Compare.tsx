"use client";
import { GlowCard } from "@/components/ui-bits";
import { extra } from "@/lib/extra";
import type { Lang } from "@/lib/content";

const Kicker = ({ children }: { children: React.ReactNode }) => <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">{children}</span>;
const Tick = ({ ok }: { ok: boolean }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={`mt-0.5 h-5 w-5 shrink-0 ${ok ? "text-gold-500" : "text-gray-600"}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    {ok ? <path d="M5 12l5 5 9-10" /> : <path d="M6 6l12 12M18 6L6 18" />}
  </svg>
);

export function Compare({ lang }: { lang: Lang }) {
  const c = extra[lang].compare;
  return (
    <section className="bg-dark-900 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <Kicker>{c.kicker}</Kicker>
          <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-5xl">{c.title}</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-800 bg-dark-800/50 p-8">
            <h3 className="mb-6 font-serif text-2xl font-bold text-gray-400">{c.oldTitle}</h3>
            <ul className="space-y-4 text-sm text-gray-400">{c.old.map((i) => <li key={i} className="flex gap-3"><Tick ok={false} />{i}</li>)}</ul>
          </div>
          <GlowCard className="border-gold-500/40">
            <div className="p-8">
              <h3 className="mb-6 font-serif text-2xl font-bold text-gold-400">{c.usTitle}</h3>
              <ul className="space-y-4 text-sm text-gray-200">{c.us.map((i) => <li key={i} className="flex gap-3"><Tick ok />{i}</li>)}</ul>
              <a href="#contact" className="gold-gradient mt-8 inline-block rounded-full px-6 py-3 text-sm font-bold text-black">{c.cta}</a>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}

export function Process({ lang }: { lang: Lang }) {
  const p = extra[lang].process;
  return (
    <section className="border-y border-gold-500/20 bg-dark-800 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Kicker>{p.kicker}</Kicker>
        <h2 className="mb-10 mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">{p.title}</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {p.steps.map((s, n) => (
            <li key={s.t}><GlowCard className="bg-dark-900"><div className="p-7">
              <span className="gold-text-gradient font-serif text-5xl font-bold" dir="ltr">0{n + 1}</span>
              <h3 className="mb-2 mt-3 font-serif text-xl font-bold text-white">{s.t}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{s.d}</p>
            </div></GlowCard></li>
          ))}
        </ol>
      </div>
    </section>
  );
}