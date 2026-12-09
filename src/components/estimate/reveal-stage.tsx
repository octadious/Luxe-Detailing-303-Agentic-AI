"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type StageContent = {
  key: string;
  label: string;
  sublabel?: string;
};

/**
 * Circle-reveal transition between two pieces of stage content: the new
 * content grows in from a small circle centered on the panel until it
 * covers it, then becomes the new base. Pure CSS clip-path + a tiny bit
 * of state — no animation library. Respects prefers-reduced-motion via
 * the global transition-duration override in globals.css.
 */
export function RevealStage({ content, className }: { content: StageContent; className?: string }) {
  const [base, setBase] = useState(content);
  const [incoming, setIncoming] = useState<StageContent | null>(null);
  const [revealed, setRevealed] = useState(false);
  const prevKey = useRef(content.key);

  useEffect(() => {
    if (content.key === prevKey.current) return;
    prevKey.current = content.key;
    setIncoming(content);
    setRevealed(false);

    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => setRevealed(true));
    });
    return () => cancelAnimationFrame(raf1);
  }, [content]);

  return (
    <div className={cn("relative overflow-hidden rounded-lg border border-border bg-surface", className)}>
      <StagePanel content={base} />
      {incoming ? (
        <div
          className="absolute inset-0 transition-[clip-path] duration-700 ease-standard"
          style={{ clipPath: revealed ? "circle(142% at 50% 50%)" : "circle(0% at 50% 50%)" }}
          onTransitionEnd={() => {
            setBase(incoming);
            setIncoming(null);
          }}
        >
          <StagePanel content={incoming} />
        </div>
      ) : null}
    </div>
  );
}

function StagePanel({ content }: { content: StageContent }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center">
      <span className="text-h2 font-semibold text-foreground">{content.label}</span>
      {content.sublabel ? (
        <span className="text-small uppercase tracking-[0.15em] text-muted">{content.sublabel}</span>
      ) : null}
    </div>
  );
}
