"use client";
import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { GlowingEffect } from "@/components/ui/glowing-effect"; // npx shadcn@latest add @aceternity/glowing-effect

export function GlowCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative h-full rounded-2xl border border-gray-800 bg-dark-800 ${className}`}>
      <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

export function CountUp({ value }: { value: string }) {
  const m = value.match(/^([\d,]+)(.*)$/);
  const target = m ? Number(m[1].replace(/,/g, "")) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !m) return;
    const c = animate(0, target, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, target]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref} dir="ltr">{m ? `${n.toLocaleString("en-US")}${m[2]}` : value}</span>;
}

// CSS marquee (keyframes in globals.css). Pauses on hover, reverses automatically in RTL.
export function Marquee({ children, seconds = 40 }: { children: React.ReactNode; seconds?: number }) {
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee-track flex w-max gap-4" style={{ animationDuration: `${seconds}s` }}>
        {children}
        <div className="contents" aria-hidden>{children}</div>
      </div>
    </div>
  );
}