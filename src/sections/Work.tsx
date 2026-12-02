"use client";
import Image from "next/image";
import { projects } from "@/data/site";
import { useReveal } from "@/components/site/motion";
import { ArrowUpRight } from "@/components/site/icons";

const SHORT: Record<string, string> = {
  "Agri Export Ops Platform": "Order lifecycle, OTIF analytics and an AI ops chatbot. Status lag: 48–72 hrs → under 1 min.",
  "AI Voice Interviewer": "Real-time spoken interviews run by an LLM, with heavy inference kept off the request path.",
  "Expense Tracker MCP": "Split expenses by asking your AI. Zod-validated tools, tested across 100+ scenarios.",
  "AI Code Review Bot": "Line-level PR comments and 5-dimension quality scores, at 87% comment accuracy.",
  "AI Resume Enhancer": "1st place, GDG Hackathon 2025",
  CollabHub: "Real-time workspaces and messaging",
  ExamFlow: "AI-assisted exam scheduling and seating",
};

const kindLabel = (kind: string) => (kind.startsWith("Company") ? "Company project" : kind);

export default function Work() {
  const ref = useReveal<HTMLElement>();
  const [featured, ...rest] = projects;
  const grid = rest.slice(0, 4);
  const more = rest.slice(4);

  return (
    <section id="work" ref={ref} className="container-x py-24 sm:py-32">
      <p data-reveal className="label">03 — Selected work</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <h2 data-reveal className="text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold tracking-[-0.025em]">
          Things I&apos;ve shipped
        </h2>
        <a
          data-reveal
          href="https://github.com/Venu005"
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-[14px] text-muted transition hover:text-fg"
        >
          All on GitHub →
        </a>
      </div>

      {/* featured */}
      <article data-reveal className="card group mt-10 grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
        <div className="relative aspect-[16/10] overflow-hidden bg-elevated lg:aspect-auto">
          <Image
            src={featured.image!}
            alt={`${featured.name} screenshot`}
            fill
            sizes="(min-width: 1024px) 660px, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <p className="label">Featured · Native apps · {featured.year}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">{featured.name}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Mac and Android, finally in sync. Pair once with a QR code, then share files, notifications, clipboard and
            calls over local Wi-Fi. No account, no cloud.
          </p>
          <ul className="mt-5 space-y-1.5 text-[14px] text-[#c9ccd2]">
            <li>— Mutual TLS 1.3 with certificate pinning</li>
            <li>— Resumable, SHA-256-verified transfers</li>
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">
            {featured.stack.slice(0, 5).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex gap-5 pt-7 text-[14px] font-medium">
            {featured.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                {l.label} <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </article>

      {/* grid */}
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {grid.map((p) => {
          const href = p.links[0]?.href;
          const Tag = href ? "a" : "div";
          return (
            <Tag
              key={p.name}
              data-reveal
              {...(href ? { href, target: "_blank", rel: "noreferrer" } : {})}
              className="card group block overflow-hidden transition hover:border-white/15"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-elevated">
                {p.image && (
                  <Image
                    src={p.image}
                    alt={`${p.name}${p.aiImage ? " (AI-generated mockup)" : ""}`}
                    fill
                    sizes="(min-width: 768px) 580px, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                )}
              </div>
              <div className="p-5 sm:p-6">
                <p className="label">
                  {kindLabel(p.kind)} · {p.year}
                  {p.aiImage ? " · AI mockup" : ""}
                </p>
                <h3 className="mt-2.5 flex items-center gap-2 text-lg font-semibold tracking-tight">
                  {p.name}
                  {href && <ArrowUpRight className="text-faint transition group-hover:text-accent" />}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{SHORT[p.name] ?? p.tagline}</p>
              </div>
            </Tag>
          );
        })}
      </div>

      {/* compact list */}
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {more.map((p) => (
          <li key={p.name} data-reveal>
            <a
              href={p.links[0]?.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 py-5 transition"
            >
              <span className="min-w-0">
                <span className="block font-medium transition group-hover:text-accent">{p.name}</span>
                <span className="block text-[14px] text-muted">{SHORT[p.name] ?? p.tagline}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1 font-mono text-[12px] text-faint">
                {p.year} <ArrowUpRight />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
