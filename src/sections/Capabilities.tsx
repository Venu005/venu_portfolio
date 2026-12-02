"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { N, SHAPES } from "@/components/hud/shapes";
import { useLenis } from "@/components/site/SmoothScroll";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  {
    key: "Full-stack",
    title: "Full-stack\nproducts",
    color: "#d2ff00",
    alt: "Particles forming a browser window",
    body: "Dashboards, SaaS and internal tools, from database schema to the last pixel.",
    points: ["Next.js · Nest.js · Postgres", "23 stage gates digitised", "Shipped in 4–6 wks vs 8"],
    file: "orders/actions.ts",
    code: "export async function createOrder(input) {\n  const order = await db.order.create({\n    data: parse(OrderSchema, input),\n  });\n  revalidatePath('/orders');\n  return order;\n}",
  },
  {
    key: "AI & LLMs",
    title: "AI &\nLLM features",
    color: "#38bdf8",
    alt: "Particles forming a rotating neural sphere",
    body: "Agents, RAG and chat over your own data, built to be reliable, not just impressive.",
    points: ["LangGraph agents & RAG", "Ops answers: days → <5 min", "87% review-comment accuracy"],
    file: "agent/ops.ts",
    code: "const agent = createReactAgent({\n  llm: model,\n  tools: [sqlTool, searchDocs],\n});\n\nconst res = await agent.invoke({\n  messages: [question],\n});",
  },
  {
    key: "Real-time",
    title: "Real-time\nsystems",
    color: "#fb923c",
    alt: "Particles orbiting in pulsing rings",
    body: "Voice, live status and alerts that arrive in milliseconds, not minutes.",
    points: ["LiveKit WebRTC voice AI", "Status lag 48–72h → <1 min", "WebSockets & live alerts"],
    file: "voice/room.ts",
    code: "room.on('trackSubscribed', (track) => {\n  stream(track)\n    .pipe(transcribe)\n    .pipe(llm)\n    .pipe(tts);\n});",
  },
  {
    key: "Backend",
    title: "Backend &\nqueues",
    color: "#a78bfa",
    alt: "A grid of particles rippling in waves",
    body: "APIs and event-driven pipelines that stay fast when the work gets heavy.",
    points: ["BullMQ · Redis · Kafka", "<120 ms APIs, 2-min jobs", "35+ REST APIs shipped"],
    file: "queues/inference.ts",
    code: "const queue = new Queue('inference');\n\nawait queue.add('interview', job, {\n  attempts: 3,\n  backoff: { type: 'exponential' },\n});",
  },
  {
    key: "Native apps",
    title: "Native\napps",
    color: "#2dd4bf",
    alt: "A laptop and a phone linked by travelling packets",
    body: "Unison: Mac and Android in sync over local Wi-Fi. No account, no cloud.",
    points: ["Swift + Kotlin", "Mutual TLS 1.3, pinned certs", "SHA-256-verified transfers"],
    file: "Unison/Pairing.swift",
    code: "let peer = try await Peer.pair(qr)\n\nfor await file in peer.incoming {\n  try file.verify(.sha256)\n  try await file.save()\n}",
  },
  {
    key: "Shipped",
    title: "Shipped,\nnot slideware",
    color: "#f43f5e",
    alt: "Particles forming the letters VY",
    body: "Eight projects in production, a hackathon win, and room for yours.",
    points: ["8 projects shipped", "1st place · GDG Hackathon", "Open for freelance"],
    file: "terminal",
    code: '$ git commit -m "ship it"\n$ vercel deploy --prod\n\n  ✓ Production: venuy.vercel.app\n  ✓ Ready in 41s',
  },
];

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const RING_COLORS = ["#d2ff00", "#38bdf8", "#2563eb", "#fb923c", "#f43f5e", "#2dd4bf"];
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const hexToRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/**
 * "What I do": a pinned, scroll-driven HUD. Scrolling moves through six chapters; on each change
 * ~1000 particles morph into a new shape (staggered from the centre out) and the copy animates in.
 */
export default function Capabilities() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const lenis = useLenis();

  // animation loop: particles + rings, chapter from scroll position
  useEffect(() => {
    const c = canvas.current!;
    const sec = section.current!;
    const g = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos: number[][] = [];
    const from: number[][] = [];
    for (let i = 0; i < N; i++) {
      const a = Math.random() * 6.283;
      const r = Math.random() * 0.9;
      pos.push([Math.cos(a) * r, Math.sin(a) * r, 1, 0]);
      from.push(pos[i].slice());
    }
    let ch = 0;
    let changedAt = performance.now();
    let colFrom = hexToRgb(CHAPTERS[0].color);
    let colNow = colFrom.slice();
    let visible = false;

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
    io.observe(sec);

    const resize = () => {
      const r = c.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.max(1, Math.round(r.width * d));
      c.height = Math.max(1, Math.round(r.height * d));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    const t0 = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      // scroll progress through the pinned section
      const rect = sec.getBoundingClientRect();
      const p = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight), 0, 0.9999);
      const next = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length));
      const within = p * CHAPTERS.length - next;
      if (next !== ch) {
        for (let i = 0; i < N; i++) from[i] = pos[i].slice();
        colFrom = colNow.slice();
        ch = next;
        changedAt = now;
        setChapter(next);
      }

      const W = c.width;
      const H = c.height;
      const cx = W / 2;
      const cy = H / 2;
      const S = Math.min(W, H);
      const u = S / 1200; // design units (preview canvas was 1200px)
      const t = reduce ? 0 : (now - t0) / 1000;
      const morph = reduce ? 1 : clamp((now - changedAt) / 700, 0, 1);
      const target = hexToRgb(CHAPTERS[ch].color);
      colNow = colFrom.map((v, k) => v + (target[k] - v) * morph);
      const col = `rgb(${colNow.map(Math.round).join(",")})`;
      g.clearRect(0, 0, W, H);

      // HUD rings
      const R = S * 0.47;
      g.lineCap = "round";
      for (let s = 0; s < 6; s++) {
        const a0 = t * 0.12 + s * (Math.PI / 3);
        const len = 0.55 + 0.25 * Math.sin(t * 0.7 + s);
        g.strokeStyle = RING_COLORS[s];
        g.globalAlpha = s === ch ? 1 : 0.5;
        g.lineWidth = (s === ch ? 14 : 8) * u;
        g.beginPath();
        g.arc(cx, cy, R, a0, a0 + len);
        g.stroke();
      }
      g.globalAlpha = 0.5;
      g.strokeStyle = "#2a2c31";
      g.lineWidth = 2 * u;
      g.beginPath();
      g.arc(cx, cy, R - 34 * u, 0, Math.PI * 2);
      g.stroke();
      for (let k = 0; k < 120; k++) {
        const a = (k / 120) * Math.PI * 2 - t * 0.05;
        const major = k % 10 === 0;
        const l = (major ? 22 : 10) * u;
        const r0 = R - 54 * u;
        g.globalAlpha = major ? 0.6 : 0.25;
        g.strokeStyle = major ? col : "#5c6069";
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        g.lineTo(cx + Math.cos(a) * (r0 - l), cy + Math.sin(a) * (r0 - l));
        g.stroke();
      }
      // progress arc: how far through this chapter you've scrolled
      g.globalAlpha = 0.9;
      g.strokeStyle = col;
      g.lineWidth = 3 * u;
      g.beginPath();
      g.arc(cx, cy, R - 84 * u, -Math.PI / 2, -Math.PI / 2 + within * Math.PI * 2);
      g.stroke();

      // particles
      const fn = SHAPES[ch];
      const scale = S * 0.36;
      g.fillStyle = col;
      const since = now - changedAt;
      for (let i = 0; i < N; i++) {
        const tg = fn(i, t);
        const f = from[i];
        const delay = (Math.sqrt(f[0] * f[0] + f[1] * f[1]) * 0.45 + (i % 17) * 0.004) * 1000;
        const k = reduce ? 1 : easeInOut(clamp((since - delay) / 900, 0, 1));
        const cur = pos[i];
        cur[0] = f[0] + (tg[0] - f[0]) * k;
        cur[1] = f[1] + (tg[1] - f[1]) * k;
        cur[2] = f[2] + (tg[2] - f[2]) * k;
        cur[3] = f[3] + (tg[3] - f[3]) * k;
        if (cur[3] <= 0.01) continue;
        const size = 3.2 * u * cur[2];
        g.globalAlpha = clamp(cur[3], 0, 1);
        g.fillRect(cx + cur[0] * scale - size / 2, cy + cur[1] * scale - size / 2, size, size);
      }
      g.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  // copy + code card animate in on every chapter change
  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = textRef.current?.querySelectorAll("[data-anim]");
    const a1 = items?.length
      ? animate(items, { opacity: [0, 1], translateY: [24, 0], duration: 650, delay: stagger(60), ease: "out(4)" })
      : null;
    const a2 = codeRef.current
      ? animate(codeRef.current.querySelectorAll(".code-line"), {
          opacity: [0, 1],
          translateX: [-10, 0],
          duration: 400,
          delay: stagger(45, { start: 150 }),
          ease: "out(3)",
        })
      : null;
    return () => {
      a1?.pause();
      a2?.pause();
    };
  }, [chapter]);

  const goTo = (i: number) => {
    const sec = section.current;
    if (!sec) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const y = top + ((i + 0.5) / CHAPTERS.length) * (sec.offsetHeight - window.innerHeight);
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const ch = CHAPTERS[chapter];
  return (
    <section ref={section} aria-label="What I do" className="relative" style={{ height: `${CHAPTERS.length * 85 + 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="container-x flex flex-1 flex-col pb-28 pt-8 sm:pt-12">
          <p className="label">
            What I do · 0{chapter + 1} / 0{CHAPTERS.length}
          </p>

          <div className="grid flex-1 items-center gap-4 lg:grid-cols-[minmax(0,370px)_minmax(0,1fr)_minmax(0,320px)] lg:gap-8">
            {/* chapter copy */}
            <div ref={textRef} key={chapter} className="order-2 lg:order-1" aria-live="polite">
              <h2
                data-anim
                className="whitespace-pre-line text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]"
                style={{ color: ch.color }}
              >
                {ch.title}
              </h2>
              <p data-anim className="mt-4 text-[15px] leading-relaxed text-muted sm:text-[16px]">
                {ch.body}
              </p>
              <span data-anim className="mt-5 hidden h-px w-full bg-white/10 sm:block" />
              <ul className="mt-5 hidden flex-col gap-2.5 font-mono text-[12px] tracking-wide text-[#c9ccd2] sm:flex">
                {ch.points.map((pt) => (
                  <li data-anim key={pt} className="flex gap-2.5">
                    <span style={{ color: ch.color }}>→</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            {/* HUD */}
            <div className="order-1 flex items-center justify-center lg:order-2">
              <canvas
                ref={canvas}
                role="img"
                aria-label={ch.alt}
                className="aspect-square w-[min(84vw,42svh)] lg:w-[min(100%,66svh)]"
              />
            </div>

            {/* code card */}
            <div ref={codeRef} key={`code-${chapter}`} className="order-3 hidden self-end lg:mb-10 lg:block">
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3.5 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#3a3d43]" />
                  <span className="h-2 w-2 rounded-full bg-[#3a3d43]" />
                  <span className="h-2 w-2 rounded-full bg-[#3a3d43]" />
                  <span className="ml-2 font-mono text-[11px] text-faint">{ch.file}</span>
                </div>
                <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12px] leading-[1.7] text-[#c9ccd2]">
                  {ch.code.split("\n").map((l, i) => (
                    <span key={i} className="code-line block min-h-[1.7em]">
                      {l}
                    </span>
                  ))}
                </pre>
              </div>
            </div>
          </div>

          {/* chapter ticker */}
          <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.key}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${c.key}`}
                aria-current={i === chapter ? "step" : undefined}
                className={cn(
                  "flex flex-col gap-2 text-left font-mono text-[10px] uppercase tracking-[0.12em] transition-colors sm:text-[11px]",
                  i === chapter ? "text-fg" : "text-faint hover:text-muted"
                )}
              >
                <span
                  className="block h-[3px] w-full rounded-full transition-colors duration-300"
                  style={{ background: i === chapter ? c.color : "rgba(255,255,255,0.12)" }}
                />
                <span className="hidden truncate sm:block">{c.key}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
