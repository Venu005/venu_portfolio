"use client";
import { profile } from "@/data/site";
import { useReveal } from "@/components/site/motion";
import { Arrow } from "@/components/site/icons";

const ROLES = [
  {
    date: "Apr 2026 — Now",
    title: "Software Engineer",
    company: "Heizen",
    body: "Built a supply-chain visibility and OTIF analytics platform for a large agri-export business. Digitised 21 manual touchpoints into 23 tracked stage gates, cutting status lag from 48–72 hours to under a minute, and shipped an AI chatbot that answers voice and text questions over operations data.",
    stack: ["Next.js", "Nest.js", "PostgreSQL", "LangGraph", "AWS"],
  },
  {
    date: "Sep 2025 — Mar 2026",
    title: "Associate Software Engineer",
    company: "Heizen",
    body: "Engineered an AI voice interview platform on LiveKit WebRTC and ElevenLabs, moving 30–120s LLM jobs onto BullMQ queues to keep APIs under 120 ms. Built a GitHub code-review bot that writes line-level comments with 87% accuracy.",
    stack: ["LiveKit", "BullMQ", "Redis", "Probot"],
  },
  {
    date: "May — Aug 2025",
    title: "Software Development Intern",
    company: "Kuteeram Tech",
    body: "Scaled inventory management across 28+ districts and cut location-based seller search time by 60% with MongoDB geospatial indexing. Wrote 35+ REST APIs on Docker and Kafka.",
    stack: ["Node.js", "MongoDB", "Kafka"],
  },
];

export default function Experience() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="experience" ref={ref} className="container-x py-24 sm:py-32">
      <p data-reveal className="label">02 — Experience</p>
      <ol className="mt-8 divide-y divide-line border-y border-line">
        {ROLES.map((r) => (
          <li key={r.date} data-reveal className="group grid gap-3 py-8 sm:grid-cols-[160px_1fr] sm:gap-8">
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-faint sm:pt-1">{r.date}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {r.title} <span className="text-faint">·</span> <span className="text-muted">{r.company}</span>
              </h3>
              <p className="mt-2.5 max-w-3xl text-[15px] leading-relaxed text-muted">{r.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {r.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <a
        data-reveal
        href={profile.resume}
        target="_blank"
        rel="noreferrer"
        className="group mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-fg"
      >
        View full résumé <Arrow className="transition-transform group-hover:translate-x-1" />
      </a>
    </section>
  );
}
