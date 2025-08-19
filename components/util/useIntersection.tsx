"use client";
import React, { useEffect, useRef, useState } from "react";

// Using global IntersectionObserverInit (DOM lib)
interface Opts extends Record<string, any> {
  root?: Element | Document | null;
  rootMargin?: string;
  threshold?: number | number[];
  freezeOnceVisible?: boolean;
}

export function useIntersection<T extends HTMLElement = HTMLElement>(
  options: Opts = {}
) {
  const ref = useRef<T | null>(null);
  const [entry, setEntry] = useState<IntersectionObserverEntry>();
  const frozen = options.freezeOnceVisible && entry?.isIntersecting;

  useEffect(() => {
    const node = ref.current;
    if (!node || frozen) return;
    const observer = new IntersectionObserver(([e]) => setEntry(e), options);
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frozen, options]);

  return { ref, entry } as const;
}

export function LazyReveal({ children }: { children: React.ReactNode }) {
  const { ref, entry } = useIntersection({
    threshold: 0.15,
    freezeOnceVisible: true,
  });
  return (
    <div
      ref={ref as any}
      className={
        "transition-opacity duration-700 will-change-opacity " +
        (entry?.isIntersecting ? "opacity-100" : "opacity-0")
      }
    >
      {children}
    </div>
  );
}
