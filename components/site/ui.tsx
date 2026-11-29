"use client";

import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { IconArrowRight } from "./icons";

export function PrimaryButton({
  children,
  className,
  size = "md",
  href,
  type,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  const sizes = {
    sm: "h-10 px-5 text-sm",
    md: "h-12 px-6 text-[15px]",
    lg: "h-14 px-8 text-base",
  };
  const classes = cn(
    "group relative isolate overflow-hidden rounded-full bg-[#f4ece4] font-semibold text-[#1a120c] shadow-[0_10px_40px_-12px_rgba(166,100,48,.5)] hover:bg-[#f4ece4] hover:text-[#1a120c]",
    sizes[size],
    className,
  );
  const inner = (
    <>
      <span className="absolute inset-0 z-0 translate-y-full bg-[linear-gradient(110deg,#f6efe6_0%,#e7d3b0_48%,#c4a574_100%)] transition-transform duration-500 group-hover:translate-y-0" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );
  if (href) {
    return (
      <Button nativeButton={false} render={<a href={href} onClick={onClick} />} className={classes}>
        {inner}
      </Button>
    );
  }
  return (
    <Button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {inner}
    </Button>
  );
}

export function GhostButton({
  children,
  className,
  href,
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const classes = cn(
    "h-12 rounded-full border border-white/15 bg-white/[0.03] px-6 text-[15px] font-semibold text-[#f4ece4] hover:border-white/30 hover:bg-white/10",
    className,
  );
  if (href) {
    return (
      <Button nativeButton={false} render={<a href={href} onClick={onClick} />} className={classes} variant="outline">
        {children}
      </Button>
    );
  }
  return (
    <Button type={type} variant="outline" onClick={onClick} className={classes}>
      {children}
    </Button>
  );
}

export function ArrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
}

export function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function SplitText({ text, start = 0 }: { text: string; start?: number }) {
  let index = start;
  return (
    <>
      {text.split(/(\s+)/).map((part, key) => {
        if (!part) return null;
        if (!part.trim()) return <span key={key}>{part}</span>;
        const order = index;
        index += 1;
        return (
          <span key={key} className="w">
            <span style={{ ["--i" as string]: order }}>{part}</span>
          </span>
        );
      })}
    </>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p data-reveal className="mb-5 inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.16em] text-[#c4a574] uppercase">
      <span className="h-px w-6 bg-current" />
      {children}
    </p>
  );
}

export function SectionTitle({
  before,
  em,
  after,
}: {
  before: string;
  em?: string;
  after?: string;
}) {
  const emStart = wordCount(before);
  const afterStart = emStart + (em ? wordCount(em) : 0);
  return (
    <h2 data-split className="is-split font-display text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
      <SplitText text={before} />
      {em ? (
        <>
          {" "}
          <em className="grad-text text-[1.08em]">
            <SplitText text={em} start={emStart} />
          </em>
        </>
      ) : null}
      {after ? <SplitText text={after} start={afterStart} /> : null}
    </h2>
  );
}

export function StatusDot({ state, label }: { state: "online" | "idle" | "offline"; label: string }) {
  const color = state === "online" ? "bg-[#c6a15b]" : state === "idle" ? "bg-[#d4a24c]" : "bg-[#8d7b6c]";
  return (
    <span className="relative inline-flex size-2.5" title={label}>
      <span className={cn("ping-dot absolute inset-0 rounded-full", color, state === "offline" && "after:hidden")} />
      <span className={cn("relative size-2.5 rounded-full", color)} />
    </span>
  );
}
