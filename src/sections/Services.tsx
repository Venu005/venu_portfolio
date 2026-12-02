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
    proof: "AI Resume Enhancer",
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
        {SERVICES.map((sv) => (
          <li
            key={sv.title}
            data-reveal
            className="card group relative flex flex-col overflow-hidden p-6 transition hover:border-white/15"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
            />
            <p className="font-mono text-[11px] text-faint">{sv.stack.join(" · ")}</p>
            <h3 className="mt-8 text-[17px] font-semibold tracking-tight">{sv.title}</h3>
            <p className="mb-6 mt-2 text-[14px] leading-relaxed text-muted">{sv.body}</p>
            <p className="mt-auto border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-faint">
              <span className="text-muted">Shipped:</span> {sv.proof}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-20">
        <p data-reveal className="label">How we&apos;d work</p>
        <ol className="relative mt-8 grid gap-8 md:grid-cols-4 md:gap-6">
          {/* connecting line: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line md:bottom-auto md:left-0 md:right-0 md:top-[5px] md:h-px md:w-auto" />
          {STEPS.map((st, i) => (
            <li key={st.n} data-reveal className="relative pl-8 md:pl-0 md:pt-8">
              <span
                aria-hidden
                className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full border md:top-0 ${
                  i === 0 ? "border-accent bg-accent" : "border-white/25 bg-base"
                }`}
              />
              <p className="font-semibold">
                {st.title}
                <span className="ml-2 font-mono text-[11px] font-normal text-faint">step {i + 1}</span>
              </p>
              <p className="mt-1 text-[14px] text-muted">{st.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
