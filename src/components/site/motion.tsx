"use client";
import { animate, stagger, splitText } from "animejs";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Fades + lifts every `[data-reveal]` element inside `ref` into view once (anime.js, staggered).
 * Elements start hidden via CSS (`.js [data-reveal]`), so there is no flash before hydration.
 */
export function useReveal<T extends HTMLElement>(options: { stagger?: number; y?: number; delay?: number } = {}) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.matches("[data-reveal]") ? [root] : Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!items.length) return;
    if (reduced()) {
      items.forEach((el) => (el.style.opacity = "1"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
        if (!visible.length) return;
        visible.forEach((el) => io.unobserve(el));
        animate(visible, {
          opacity: [0, 1],
          translateY: [options.y ?? 18, 0],
          duration: 800,
          delay: stagger(options.stagger ?? 70, { start: options.delay ?? 0 }),
          ease: "out(4)",
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [options.stagger, options.y, options.delay]);
  return ref;
}

/** Wrapper that reveals its `[data-reveal]` children (or itself) on scroll. */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  stagger: s,
  self,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "ul" | "ol" | "article";
  stagger?: number;
  self?: boolean;
}) {
  const ref = useReveal<HTMLDivElement>({ stagger: s });
  const props = self ? { "data-reveal": "" } : {};
  return (
    <Tag ref={ref as never} className={className} {...props}>
      {children}
    </Tag>
  );
}

/** Headline whose characters rise in one by one (anime.js splitText). */
export function SplitHeading({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
  onMount = false,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
  onMount?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) {
      if (el) el.style.opacity = "1";
      return;
    }
    const split = splitText(el, { chars: { wrap: "clip" } });
    el.style.opacity = "1";
    const run = () =>
      animate(split.chars, {
        translateY: ["105%", "0%"],
        duration: 900,
        delay: stagger(18, { start: delay }),
        ease: "out(4)",
      });
    if (onMount) {
      const a = run();
      return () => {
        a.revert();
        split.revert();
      };
    }
    let a: ReturnType<typeof run> | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        a = run();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      a?.revert();
      split.revert();
    };
  }, [delay, onMount]);
  return (
    <Tag ref={ref} className={cn("opacity-0", className)} aria-label={text}>
      {text}
    </Tag>
  );
}

/** Animated number for stat tiles, e.g. "90%", "<120ms", "800+". */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\D*)([\d.]+)(.*)$/);
    if (!el || !m || reduced()) return;
    const [, pre, num, post] = m;
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const counter = { v: 0 };
    el.textContent = `${pre}0${post}`;
    let a: ReturnType<typeof animate> | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      a = animate(counter, {
        v: parseFloat(num),
        duration: 1600,
        ease: "out(3)",
        onUpdate: () => (el.textContent = `${pre}${counter.v.toFixed(decimals)}${post}`),
      });
    });
    io.observe(el);
    return () => {
      io.disconnect();
      a?.pause();
    };
  }, [value]);
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
