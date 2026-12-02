"use client";
import { useReveal } from "@/components/site/motion";

const SERVICES = [
  {
    title: "Full-stack web apps",
    body: "Dashboards, SaaS and internal tools with Next.js, Node and Postgres.",
    stack: ["Next.js", "Nest.js", "Postgres"],
    proof: "Agri Export Ops Platform",
  },
  {
    title: "AI & LLM features",
    body: "Chat over your data, RAG, agents, MCP servers and voice AI.",
    stack: ["LangGraph", "RAG", "MCP"],
    proof: "Ops chatbot, Expense MCP",
  },
  {
    title: "Backend & real-time",
    body: "APIs, queues and event-driven systems that stay fast under load.",
    stack: ["BullMQ", "Redis", "LiveKit"],
    proof: "AI Voice Interviewer",
  },
  {
    title: "MVPs for startups",
    body: "A working, shippable product in weeks, built with founders.",
    stack: ["Scope", "Build", "Deploy"],
    proof: "Resume Enhancer, ExamFlow",
  },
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
        {SERVICES.map((sv, i) => (
          <li
            key={sv.title}
            data-reveal
            className="card group relative flex flex-col overflow-hidden p-6 transition hover:border-white/15"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
            />
            <div className="flex items-baseline justify-between font-mono text-[11px] text-faint">
              <span className="text-fg/80">0{i + 1}</span>
              <span>{sv.stack.join(" · ")}</span>
            </div>
            <h3 className="mt-8 text-[17px] font-semibold tracking-tight">{sv.title}</h3>
            <p className="mb-6 mt-2 text-[14px] leading-relaxed text-muted">{sv.body}</p>
            <p className="mt-auto border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-faint">
              <span className="text-muted">Shipped:</span> {sv.proof}
            </p>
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
