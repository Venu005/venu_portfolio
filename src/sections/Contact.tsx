"use client";
import { useState } from "react";
import { profile } from "@/data/site";
import { useReveal } from "@/components/site/motion";
import { Arrow } from "@/components/site/icons";

const NEXT = [
  "I reply within a day with a few questions.",
  "A short call on your goals and users.",
  "Clear scope and milestones, agreed up front.",
  "Weekly demos on a live URL, then we ship.",
];

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Project enquiry${name ? ` from ${name}` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
  };

  const field =
    "w-full rounded-xl border border-line bg-base/60 px-4 py-3 text-[15px] text-fg placeholder:text-faint outline-none transition focus:border-white/25";

  return (
    <section id="contact" ref={ref} className="container-x py-24 sm:py-32">
      <p data-reveal className="label">05 — Contact</p>
      <div data-reveal className="card mt-6 grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-10">
        <div>
          <h2 className="text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Let&apos;s build something.</h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">
            Tell me what you&apos;re working on, even if it&apos;s only a rough idea.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block break-all text-lg font-medium underline decoration-accent decoration-2 underline-offset-[6px] transition hover:text-accent sm:text-xl"
          >
            {profile.email}
          </a>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <label className="flex flex-col gap-2">
            <span className="label">Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Your name" autoComplete="name" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="label">What are you building?</span>
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              required
              rows={5}
              className={`${field} resize-none`}
              placeholder="A few lines about the project, timeline and budget"
            />
          </label>
          <button type="submit" className="btn-primary mt-2 self-start">
            Send enquiry <Arrow />
          </button>
        </form>
        <div className="border-t border-line pt-6 lg:col-start-1 lg:row-start-2">
          <p className="label">What happens next</p>
          <ol className="mt-4 space-y-3">
            {NEXT.map((step, i) => (
              <li key={step} className="flex gap-4 text-[15px]">
                <span className="w-5 shrink-0 pt-px font-mono text-[12px] leading-6 text-faint">{i + 1}</span>
                <span className="leading-6 text-muted">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
