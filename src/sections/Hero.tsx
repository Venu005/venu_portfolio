"use client";
import dynamic from "next/dynamic";
import { profile, stats } from "@/data/site";
import { CountUp, SplitHeading, useReveal } from "@/components/site/motion";
import { Arrow, GitHub, LinkedIn, XIcon } from "@/components/site/icons";

const Laptop3D = dynamic(() => import("@/components/site/Laptop3D"), { ssr: false });

const socialIcon = (label: string) => {
  if (label === "GitHub") return <GitHub />;
  if (label === "LinkedIn") return <LinkedIn />;
  if (label.startsWith("X")) return <XIcon />;
  return <span className="font-mono text-[12px]">{label}</span>;
};

export default function Hero() {
  const ref = useReveal<HTMLElement>({ stagger: 90, delay: 350 });
  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-28 sm:pt-32">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[10%] h-[520px] w-[620px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(210,255,0,0.10), transparent)" }}
      />

      <div className="container-x relative grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="max-w-xl">
          <p
            data-reveal
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[12px] text-muted"
          >
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            Available for freelance · Hyderabad, IST
          </p>
          <p data-reveal className="label mt-7 !text-muted">
            {profile.role} @ {profile.company}
          </p>
          <SplitHeading
            as="h1"
            onMount
            delay={150}
            text={`${profile.firstName} ${profile.lastName}`}
            className="mt-3 text-[clamp(2.75rem,7vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          />
          <p data-reveal className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">
            I build AI products, full-stack platforms and real-time systems, and ship them fast. Most recently: a
            supply-chain platform delivered in 4–6 weeks against an 8-week plan.
          </p>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              View my work <Arrow />
            </a>
            <a href="#contact" className="btn-outline">
              Get in touch
            </a>
          </div>
          <ul data-reveal className="mt-8 flex items-center gap-1">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 min-w-10 items-center justify-center rounded-full px-2 text-muted transition hover:bg-white/[0.06] hover:text-fg"
                >
                  {socialIcon(s.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <Laptop3D className="aspect-[5/4] w-full" />
          <p className="label mt-1 text-center">Interactive 3D · move to tilt · click to spin</p>
        </div>
      </div>

      {/* stats strip */}
      <div className="container-x relative mt-16 sm:mt-20">
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              className={`bg-surface/40 p-5 sm:p-6 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  <CountUp value={s.value} />
                </span>
                <span className="ml-1 font-mono text-sm text-accent">{s.unit}</span>
                <p className="mt-2 text-[13px] leading-snug text-muted">{s.label}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
