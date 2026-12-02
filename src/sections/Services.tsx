"use client";
import { useReveal } from "@/components/site/motion";
import { Lines, Monitor, Rocket, Sparkle } from "@/components/site/icons";

const SERVICES = [
  { icon: Monitor, title: "Full-stack web apps", body: "Dashboards, SaaS and internal tools with Next.js, Node and Postgres." },
  { icon: Sparkle, title: "AI & LLM features", body: "Chat over your data, RAG, agents, MCP servers and voice AI." },
  { icon: Lines, title: "Backend & real-time", body: "APIs, queues and event-driven systems that stay fast under load." },
  { icon: Rocket, title: "MVPs for startups", body: "A working, shippable product in weeks, built with founders." },
];
const STEPS = [
  { n: "01", title: "Discover", body: "A short call on goals and users." },
  { n: "02", title: "Plan", body: "Clear scope and milestones." },
  { n: "03", title: "Build", body: "Weekly demos on a live URL." },
  { n: "04", title: "Ship", body: "Deploy, document, support." },
];

export default function Services() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="freelance" ref={ref} className="container-x py-24 sm:py-32">
      <p data-reveal className="label">04 — Freelance</p>
      <h2 data-reveal className="mt-4 text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold tracking-[-0.025em]">
        Need something built?
      </h2>
      <p data-reveal className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">
        I take on a few projects alongside my full-time role, for founders and teams who need one engineer to own it end
        to end.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(({ icon: Icon, title, body }) => (
          <li key={title} data-reveal className="card p-6 transition hover:border-white/15">
            <Icon className="text-accent" />
            <h3 className="mt-5 font-semibold">{title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{body}</p>
          </li>
        ))}
      </ul>
      <ol className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <li key={s.n} data-reveal>
            <p className="font-mono text-[12px] text-accent">{s.n}</p>
            <p className="mt-2 font-semibold">{s.title}</p>
            <p className="mt-1 text-[14px] text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
