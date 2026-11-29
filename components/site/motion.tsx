"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function splitWords(el: HTMLElement) {
  if (el.dataset.splitReady) return;
  if (el.querySelector(".w")) {
    el.dataset.splitReady = "1";
    el.classList.add("is-split");
    return;
  }
  el.dataset.splitReady = "1";
  let index = 0;
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent ?? "";
        const frag = document.createDocumentFragment();
        text.split(/([ \t\n\r]+)/).forEach((part) => {
          if (!part) return;
          if (!part.trim()) {
            frag.append(part);
            return;
          }
          const wrap = document.createElement("span");
          const inner = document.createElement("span");
          wrap.className = "w";
          inner.textContent = part;
          inner.style.setProperty("--i", String(index));
          index += 1;
          wrap.append(inner);
          frag.append(wrap);
        });
        child.replaceWith(frag);
      } else if (child instanceof HTMLElement && child.tagName !== "BR") {
        walk(child);
      }
    });
  };
  walk(el);
  el.classList.add("is-split");
}

export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) root.classList.add("reduced");
    root.classList.remove("has-cursor");

    document.querySelectorAll<HTMLElement>("[data-split]").forEach(splitWords);

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal], [data-split], .footer-word");
    const seen = new Set<Element>();
    const mark = (el: Element) => {
      if (seen.has(el)) return;
      seen.add(el);
      el.classList.add("is-in");
      window.setTimeout(() => el.classList.add("revealed"), 1100);
    };
    let observer: IntersectionObserver | null = null;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach(mark);
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            mark(entry.target);
            observer?.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
      );
      targets.forEach((el) => observer?.observe(el));
    }

    const progress = document.querySelector<HTMLElement>(".scroll-progress > span");
    const nav = document.querySelector<HTMLElement>(".site-nav");
    const marquee = document.querySelector<HTMLElement>("[data-marquee]");
    let lastY = window.scrollY;
    let vel = 0;
    let prevY = window.scrollY;
    let mqX = 0;
    let dir = -1;
    let frame = 0;
    let alive = true;

    const tick = () => {
      if (!alive) return;
      const y = window.scrollY;
      vel = lerp(vel, y - prevY, 0.12);
      prevY = y;
      if (marquee && !reduced) {
        if (Math.abs(vel) > 0.4) dir = vel > 0 ? -1 : 1;
        const speed = 0.7 + Math.min(Math.abs(vel) * 0.28, 12);
        mqX += dir * speed;
        const period = marquee.scrollWidth / 2;
        if (period > 0) {
          if (mqX <= -period) mqX += period;
          if (mqX > 0) mqX -= period;
        }
        marquee.style.transform = `translate3d(${mqX}px, 0, 0)`;
      }
      if (nav) {
        const hide = y > lastY && y > 420 && Math.abs(y - lastY) > 6;
        const show = y < lastY && Math.abs(y - lastY) > 6;
        if (hide) nav.classList.add("is-hidden");
        if (show || y < 80) nav.classList.remove("is-hidden");
        nav.classList.toggle("is-scrolled", y > 24);
      }
      lastY = y;
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <div className="scroll-progress" aria-hidden>
      <span />
    </div>
  );
}
