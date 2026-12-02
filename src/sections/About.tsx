"use client";
import Image from "next/image";
import { useReveal } from "@/components/site/motion";

const TILES = [
  { title: "1st place", body: "GDG Hackathon 2025, out of 20+ teams" },
  { title: "LeetCode Knight", body: "Rank 797, Weekly Contest 438" },
  { title: "Shipped early", body: "Enterprise platform 2+ weeks ahead of plan" },
];

export default function About() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="about" ref={ref} className="container-x py-24 sm:py-32">
      <p data-reveal className="label">01 — About</p>
      <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div>
          <h2 data-reveal className="max-w-2xl text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-tight tracking-[-0.025em]">
            I turn messy, manual workflows into software people actually use.
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-[16px] leading-relaxed text-muted">
            <p data-reveal>
              I&apos;m a software engineer at <span className="text-fg">Heizen</span>, building products for enterprise teams and
              startups: a supply-chain visibility platform for a large agri-export business, a real-time AI voice
              interviewer, and a GitHub code-review bot.
            </p>
            <p data-reveal>
              I work close to the people who use what I build. For one platform I spent 20 days on factory floors before
              designing a single screen. After hours I build native apps like{" "}
              <a href="#work" className="text-fg underline decoration-white/30 underline-offset-4 hover:decoration-accent">
                Unison
              </a>{" "}
              and experiment with MCP and AI agents.
            </p>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {TILES.map((t) => (
              <li key={t.title} data-reveal className="card p-5">
                <p className="text-[15px] font-semibold">{t.title}</p>
                <p className="mt-1.5 text-[13px] leading-snug text-muted">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure data-reveal className="mx-auto w-full max-w-[380px]">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src="/me/portrait.webp"
              alt="Illustrated portrait of Venusai Yalamanchili"
              width={900}
              height={1200}
              sizes="(min-width: 1024px) 380px, 90vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="label mt-3">B.Tech CSE · IIITDM Kurnool · CGPA 8.85</figcaption>
        </figure>
      </div>
    </section>
  );
}
