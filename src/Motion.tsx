import {
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const preference = matchMedia("(prefers-reduced-motion: reduce)");
function subscribe(fn: () => void) {
  preference.addEventListener("change", fn);
  return () => preference.removeEventListener("change", fn);
}
export function useReduced() {
  return useSyncExternalStore(subscribe, () => preference.matches);
}

export function Progress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
export function Portrait({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [10, -10]);
  return (
    <div ref={target}>
      <motion.div style={{ y: reduced ? 0 : y }}>{children}</motion.div>
    </div>
  );
}

// A stepped, clipped strip keeps the visible digits sharp without per-frame layout.
export function Count({
  end,
  decimal = false,
}: {
  end: number;
  decimal?: boolean;
}) {
  const format = (n: number) =>
    decimal ? n.toFixed(1) : String(Math.round(n));
  const reduced = useReduced();
  const steps = 40;
  if (reduced) return <>{format(end)}</>;
  return (
    <span className="counter">
      <span className="sr-only">{format(end)}</span>
      <span aria-hidden className="reel">
        {Array.from({ length: steps + 1 }, (_, i) => (
          <span key={i}>{format((end * i) / steps)}</span>
        ))}
      </span>
    </span>
  );
}

// Static path segments light up in sequence, without animating SVG stroke geometry.
export function ToothLine({ d }: { d: string }) {
  return (
    <g>
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          d={d}
          pathLength={32}
          strokeDasharray="1.05 32"
          strokeDashoffset={-i}
          style={{ animationDelay: `${i * 20}ms` }}
        />
      ))}
    </g>
  );
}

function buttons() {
  const mouse = matchMedia("(hover:hover) and (pointer:fine)");
  const abort = new AbortController();
  const options = { signal: abort.signal, passive: true };
  document.querySelectorAll<HTMLElement>(".btn, .menu").forEach((el) => {
    let rect: DOMRect | undefined;
    el.addEventListener(
      "pointerenter",
      (e) => {
        if (mouse.matches && e.pointerType === "mouse")
          rect = el.getBoundingClientRect();
      },
      options,
    );
    el.addEventListener(
      "pointermove",
      (e) => {
        if (!rect) return;
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
        el.style.transform = `translate3d(${x}px,${y}px,0)`;
      },
      options,
    );
    el.addEventListener(
      "pointerleave",
      () => {
        rect = undefined;
        el.style.transform = "";
      },
      options,
    );
    el.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0) return;
        const box = el.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = `${e.clientX - box.left}px`;
        ripple.style.top = `${e.clientY - box.top}px`;
        el.append(ripple);
        const anim = ripple.animate(
          [
            { transform: "translate(-50%,-50%) scale(0)", opacity: 0.2 },
            { transform: "translate(-50%,-50%) scale(1)", opacity: 0 },
          ],
          { duration: 450, easing: "ease-out" },
        );
        anim.onfinish = () => ripple.remove();
      },
      options,
    );
    abort.signal.addEventListener("abort", () => {
      el.style.transform = "";
      el.querySelectorAll(".ripple").forEach((r) => r.remove());
    });
  });
  return () => abort.abort();
}

const targets =
  ".intro > :not(h1), h1 span, .art, .trust .wrap > div, #treatments h2, .treatment-item, .treatment-view, .split > *, #facilities h2, #facilities li, footer .wrap > *, .image-reveal, .patient-first-intro > *, .patient-first-grid article, .preventive-inner > *, .preventive-grid article, .faq-intro > *, .faq-list details";
export function usePageMotion() {
  const reduced = useReduced();
  const played = useRef(new WeakSet<Element>());
  useLayoutEffect(() => {
    // Reduced-motion users should see the page immediately, with no entrance effects.
    if (reduced) {
      document.querySelectorAll<HTMLElement>(targets).forEach((el) => {
        el.style.opacity = "";
      });
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      syncTouch: false,
      lerp: 0.13,
    });
    const cleanup = buttons();
    const pending = new Set(document.querySelectorAll<HTMLElement>(targets));
    const running = new Set<Animation>();

    // If IntersectionObserver is unavailable, leave all content visible.
    if (typeof IntersectionObserver === "undefined") {
      lenis.destroy();
      cleanup();
      return;
    }

    const io = new IntersectionObserver((entries) => {
      let index = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        pending.delete(el);
        played.current.add(el);
        el.style.opacity = "";
        const pop = el.matches(".trust .wrap > div");
        const imageReveal = el.matches(".image-reveal");
        const delay = Math.min(index++, 6) * 65;
        if (imageReveal) {
          const image = el.querySelector<HTMLElement>("img");
          const reveal = el.animate(
            [
              { clipPath: "inset(0 100% 0 0 round 18px)", opacity: 0.7 },
              { clipPath: "inset(0 0 0 0 round 18px)", opacity: 1 },
            ],
            {
              duration: 1050,
              delay,
              fill: "backwards",
              easing: "cubic-bezier(.76,0,.24,1)",
            },
          );
          running.add(reveal);
          reveal.onfinish = () => running.delete(reveal);
          if (image) {
            const imageMotion = image.animate(
              [{ transform: "scale(1.12)" }, { transform: "scale(1)" }],
              {
                duration: 1450,
                delay,
                fill: "backwards",
                easing: "cubic-bezier(.2,.75,.25,1)",
              },
            );
            running.add(imageMotion);
            imageMotion.onfinish = () => running.delete(imageMotion);
          }
          continue;
        }
        const frames: Keyframe[] = [
          {
            opacity: 0,
            transform: `translateY(24px) scale(${pop ? 0.84 : 1})`,
          },
          ...(pop
            ? [
                {
                  opacity: 1,
                  transform: "translateY(-2px) scale(1.04)",
                  offset: 0.7,
                },
              ]
            : []),
          { opacity: 1, transform: "translateY(0) scale(1)" },
        ];
        const a = el.animate(frames, {
          duration: 510,
          delay,
          fill: "backwards",
          easing: "cubic-bezier(.2,.75,.25,1)",
        });
        running.add(a);
        a.onfinish = () => running.delete(a);
        el.querySelectorAll<HTMLElement>(".reel").forEach((reel) => {
          const count = reel.animate(
            [
              { transform: "translateY(0)" },
              { transform: "translateY(-48em)" },
            ],
            {
              duration: 950,
              delay,
              fill: "backwards",
              easing: "steps(40,end)",
            },
          );
          running.add(count);
          count.onfinish = () => running.delete(count);
        });
      }
    });

    for (const el of pending) {
      if (played.current.has(el)) continue;
      el.style.opacity = "0";
      io.observe(el);
    }
    return () => {
      io.disconnect();
      pending.forEach((el) => (el.style.opacity = ""));
      running.forEach((a) => a.cancel());
      cleanup();
      lenis.destroy();
    };
  }, [reduced]);
  return reduced;
}
