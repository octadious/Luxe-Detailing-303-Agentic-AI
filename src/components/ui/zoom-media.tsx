"use client";

import { useEffect, useRef, useState } from "react";
import { PlaceholderMedia } from "./placeholder-media";

type Aspect = "video" | "square" | "portrait";
type Variant = "panel" | "outline";

type ZoomMediaProps = {
  label: string;
  src?: string;
  alt?: string;
  aspect?: Aspect;
  variant?: Variant;
  className?: string;
};

/**
 * Wraps PlaceholderMedia with a click-to-zoom interaction: clicking the
 * image scales it up into a full-screen overlay. Works identically
 * whether `src` is a real photo or still the placeholder state, so the
 * interaction is already correct once real photography is added.
 */
export function ZoomMedia({ label, src, alt, aspect = "video", variant = "panel", className }: ZoomMediaProps) {
  const [zoomed, setZoomed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (zoomed) {
      closeRef.current?.focus();
    }
    document.body.style.overflow = zoomed ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [zoomed]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && zoomed) {
        setZoomed(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [zoomed]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setZoomed(true)}
        aria-label={`View larger: ${label}`}
        className="block w-full cursor-zoom-in rounded-lg transition-transform duration-300 ease-standard hover:scale-[1.02]"
      >
        <PlaceholderMedia label={label} src={src} alt={alt} aspect={aspect} variant={variant} className={className} />
      </button>

      {zoomed ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-background/95 p-6"
        >
          <div className="w-full max-w-4xl">
            <PlaceholderMedia label={label} src={src} alt={alt} aspect={aspect} variant={variant} />
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => {
              setZoomed(false);
              triggerRef.current?.focus();
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border px-6 py-3 text-small font-medium text-foreground transition-colors duration-150 ease-standard hover:border-accent hover:text-accent"
          >
            Close
          </button>
        </div>
      ) : null}
    </>
  );
}
