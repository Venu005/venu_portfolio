"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Laptop3D = dynamic(() => import("@/components/site/Laptop3D"), { ssr: false });

const LAYERS = [
  { name: "Frontend", stack: "React · Next.js · Tailwind", color: "#d2ff00" },
  { name: "AI layer", stack: "LLMs · LangGraph · RAG", color: "#38bdf8" },
  { name: "Backend", stack: "Node · Nest · BullMQ", color: "#a78bfa" },
  { name: "Infra", stack: "AWS · Docker · Postgres", color: "#fb923c" },
];

/**
 * "How I build": a pinned section where scrolling turns the laptop into line art and pulls it apart
 * into labelled layers (three.js + scroll progress).
 */
export default function HowIBuild() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const sec = section.current!;
    let raf = 0;
    let last = -1;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      // hold the solid laptop briefly, explode, then hold the exploded view
      const raw = -r.top / Math.max(1, r.height - window.innerHeight);
      const p = Math.max(0, Math.min(1, (raw - 0.08) / 0.78));
      progress.current = p;
      const n = Math.round(p * 100);
      if (n !== last) {
        last = n;
        setPct(n);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={section} aria-label="How I build" className="relative h-[300vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 55% 60% at 62% 50%, #000 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 55% 60% at 62% 50%, #000 30%, transparent 80%)",
          }}
        />
        <div className="container-x relative grid h-full grid-rows-[auto_1fr] gap-2 pb-28 pt-10 lg:grid-cols-[360px_1fr] lg:grid-rows-1 lg:items-center lg:gap-6 lg:pt-0">
          <div>
            <p className="label">Under the hood</p>
            <h2 className="mt-3 text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              How I build,
              <br />
              <span className="text-accent">layer by layer.</span>
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted sm:text-[16px]">
              Scroll and the laptop comes apart. Every product I ship has the same four layers, and I own all of them.
            </p>
            <ul className="mt-6 hidden flex-col gap-3.5 sm:flex">
              {LAYERS.map((l, i) => {
                const on = pct >= 62 + i * 9;
                return (
                  <li key={l.name} className="flex items-start gap-3.5 transition-opacity duration-500" style={{ opacity: on ? 1 : 0.4 }}>
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: l.color }} />
                    <span>
                      <span className="block text-[15px] font-semibold">{l.name}</span>
                      <span className="block font-mono text-[12px] text-muted">{l.stack}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 hidden max-w-sm lg:block">
              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                <span>Scroll progress</span>
                <span className="text-accent">{pct}%</span>
              </div>
              <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>

          <Laptop3D mode="explode" progress={progress} className="h-full min-h-0 w-full lg:h-[min(80svh,720px)]" />
        </div>
      </div>
    </section>
  );
}
