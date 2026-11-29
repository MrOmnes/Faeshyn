"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "cn";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.classList.add("is-visible");
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal flex w-full justify-center", className)}>
      {children}
    </div>
  );
}

export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      className="inline-block transition-transform duration-300 ease-out"
      onPointerMove={(event) => {
        const node = ref.current;
        if (!node || event.pointerType === "touch") return;
        const box = node.getBoundingClientRect();
        const x = event.clientX - (box.left + box.width / 2);
        const y = event.clientY - (box.top + box.height / 2);
        node.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </span>
  );
}

export function TiltCard({ children, className, max = 8, shadow = true }: { children: ReactNode; className?: string; max?: number; shadow?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn("relative transition-[transform,box-shadow] duration-300 ease-out will-change-transform", className)}
      onPointerMove={(event) => {
        const node = ref.current;
        if (!node || event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const box = node.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        node.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg) scale3d(1.015, 1.015, 1.015)`;
        if (shadow) {
          node.style.boxShadow = `${(0.5 - x) * 40}px ${(0.5 - y) * 40 + 25}px 60px -10px rgba(0, 0, 0, 0.6), 0 0 40px -10px rgba(88, 101, 242, 0.35)`;
        }
        if (glare.current) {
          glare.current.style.opacity = "1";
          glare.current.style.background = `radial-gradient(circle at ${100 * x}% ${100 * y}%, rgba(255,255,255,0.12), transparent 55%)`;
        }
      }}
      onPointerLeave={() => {
        const node = ref.current;
        if (!node) return;
        node.style.transform = "";
        node.style.boxShadow = "";
        if (glare.current) glare.current.style.opacity = "0";
      }}
    >
      {children}
      <div ref={glare} aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300" />
    </div>
  );
}

export function SectionHeading({ kicker, title, description, className }: { kicker: string; title: string; description?: string; className?: string }) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", className)}>
      <p className="font-mono text-xs tracking-widest text-accent uppercase">
        <span className="text-muted-foreground">#</span>
        {kicker.toLowerCase()}
      </p>
      <h2 className="font-serif text-4xl leading-tight font-medium text-balance text-card-foreground md:text-5xl">{title}</h2>
      {description ? <p className="text-lg leading-relaxed font-light text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function InteractiveBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const surface = canvas.current;
    const orb = glow.current;
    const progress = bar.current;
    if (!surface || !orb || !progress) return;
    const context = surface.getContext("2d");
    if (!context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    const dots: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const pointer = { x: -9999, y: -9999 };
    const follow = { x: window.innerWidth / 2, y: window.innerHeight / 3 };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      surface.width = width * ratio;
      surface.height = height * ratio;
      surface.style.width = `${width}px`;
      surface.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots.length = 0;
      const count = Math.min(110, Math.floor((width * height) / 16000));
      for (let index = 0; index < count; index += 1) {
        dots.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.4 * Math.random() + 0.6,
        });
      }
    };
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onDown = (event: PointerEvent) => {
      for (const dot of dots) {
        const dx = dot.x - event.clientX;
        const dy = dot.y - event.clientY;
        const distance = Math.hypot(dx, dy);
        if (distance < 240 && distance > 0) {
          const force = (240 - distance) / 240;
          dot.vx += (dx / distance) * force * 4;
          dot.vy += (dy / distance) * force * 4;
        }
      }
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const tick = () => {
      context.clearRect(0, 0, width, height);
      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 130 && distance > 0) {
          dot.x += (dx / distance) * 1.4;
          dot.y += (dy / distance) * 1.4;
        }
        dot.vx *= 0.985;
        dot.vy *= 0.985;
        if (Math.abs(dot.vx) < 0.12) dot.vx += (Math.random() - 0.5) * 0.04;
        if (Math.abs(dot.vy) < 0.12) dot.vy += (Math.random() - 0.5) * 0.04;
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0) dot.x = width;
        if (dot.x > width) dot.x = 0;
        if (dot.y < 0) dot.y = height;
        if (dot.y > height) dot.y = 0;
      }
      for (let i = 0; i < dots.length; i += 1) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j += 1) {
          const b = dots[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < 110) {
            context.strokeStyle = `rgba(148, 163, 184, ${0.12 * (1 - distance / 110)})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
        const near = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (near < 200) {
          context.strokeStyle = `rgba(88, 101, 242, ${0.55 * (1 - near / 200)})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
        context.fillStyle = near < 200 ? "rgba(212, 179, 131, 0.9)" : "rgba(148, 163, 184, 0.45)";
        context.beginPath();
        context.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        context.fill();
      }
      if (pointer.x > -9000) {
        follow.x += (pointer.x - follow.x) * 0.08;
        follow.y += (pointer.y - follow.y) * 0.08;
      }
      orb.style.transform = `translate3d(${follow.x - 300}px, ${follow.y - 300}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerleave", onLeave);
    if (reduced) {
      tick();
      cancelAnimationFrame(frame);
    } else {
      frame = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div ref={glow} className="absolute top-0 left-0 size-[600px] rounded-full bg-primary/15 blur-[110px] will-change-transform" />
        <canvas ref={canvas} className="absolute inset-0" />
      </div>
      <div ref={bar} aria-hidden className="fixed top-0 left-0 z-[60] h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-primary via-chart-5 to-accent" />
    </>
  );
}
