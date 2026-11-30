import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while the element is on screen. With `once`, stays true after the first time. */
export function useInView<T extends Element>(once = false, threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold]);
  return [ref, inView] as const;
}

/** A counter that advances every `ms` while `active`. */
export function useTicker(ms: number, active = true) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active || reducedMotion()) return;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [ms, active]);
  return tick;
}

export type Metrics = { cpu: number[]; ram: number[]; disk: number[]; gpu: number[] };

const wave = (base: number, amp: number, i: number) =>
  Math.max(1, Math.round(base + Math.sin(i * 0.9) * amp + Math.sin(i * 2.3) * amp * 0.5));

const sample = (t: number): Metrics => {
  const series = (base: number, amp: number, seed: number) =>
    Array.from({ length: 24 }, (_, i) => wave(base, amp, t + i + seed));
  return { cpu: series(42, 9, 0), ram: series(88, 1, 4), disk: series(3, 1, 7), gpu: series(14, 4, 2) };
};

/** Illustrative metrics, one reading per second. */
export function useMetrics() {
  return sample(useTicker(1000));
}

/**
 * Writes scroll progress to a CSS variable on the root: --page (0..1 over the
 * whole page), which drives the top progress bar.
 */
export function useScrollVars(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      const clamp = (n: number) => Math.min(1, Math.max(0, n));
      el.style.setProperty("--page", String(clamp(-rect.top / span)));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true, capture: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue, { capture: true });
      window.removeEventListener("resize", queue);
    };
  }, [ref]);
}

/** Scale factor that fits a fixed-size composition inside its container. */
export function useFit<T extends HTMLElement>(width: number, height: number, max = 1) {
  const ref = useRef<T>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (w && h) setScale(Math.min(max, w / width, h / height));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, height, max]);
  return [ref, scale] as const;
}

/** Cursor spotlight: sets --mx / --my on the hovered element. */
export function spotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}
