"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { profile } from "@/data/site";
import { cn } from "@/lib/utils";

const LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "freelance", label: "Freelance" },
  { id: "contact", label: "Contact" },
];

/** Top header (scrolls away) + a floating glass nav pinned to the bottom of the screen. */
export default function Nav() {
  const bar = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>("");

  // glass bar slides up once the page has loaded
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      return;
    }
    const a = animate(el, {
      opacity: [0, 1],
      translateY: [40, 0],
      duration: 900,
      delay: 900,
      ease: "out(4)",
    });
    return () => {
      a.pause();
    };
  }, []);

  // highlight the section under the middle of the screen
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let cur = "";
      for (const l of LINKS) {
        const r = document.getElementById(l.id)?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom > mid) cur = l.id;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="container-x flex h-20 items-center justify-between">
          <a href="#top" className="group flex items-center gap-3" aria-label="Venusai Yalamanchili, back to top">
            <Image
              src="/me/avatar.webp"
              alt=""
              width={36}
              height={36}
              priority
              className="h-9 w-9 rounded-full ring-1 ring-white/10 transition group-hover:ring-white/30"
            />
            <span className="text-[15px] font-semibold tracking-tight">
              {profile.firstName} {profile.lastName}
            </span>
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-outline !px-4 !py-2">
            Résumé
          </a>
        </div>
      </header>

      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6">
        <nav
          ref={bar}
          aria-label="Sections"
          className="glass-nav pointer-events-auto flex items-center gap-1 rounded-full p-1.5 opacity-0"
        >
          <a href="#top" aria-label="Back to top" className="shrink-0 rounded-full p-0.5 transition hover:bg-white/10">
            <Image src="/me/avatar.webp" alt="" width={32} height={32} className="h-8 w-8 rounded-full" />
          </a>
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className={cn(
                "rounded-full px-3 py-2 text-[13px] font-medium text-muted transition hover:bg-white/[0.06] hover:text-fg",
                active === l.id && "bg-white/10 text-fg",
                (l.id === "about" || l.id === "experience" || l.id === "freelance") && "hidden md:inline-block"
              )}
            >
              {l.label}
            </a>
          ))}
          <span aria-hidden className="mx-1 h-5 w-px bg-white/15" />
          <a href="#contact" className="btn-primary shrink-0 !px-4 !py-2 text-[13px]">
            Hire me
          </a>
        </nav>
      </div>
    </>
  );
}
