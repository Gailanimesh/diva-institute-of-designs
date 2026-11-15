"use client";

import { useEffect } from "react";

/* Drives the page's interactive motion. Renders nothing itself: it watches
   scrolling and the pointer, and sets classes and CSS variables that the
   stylesheet animates. */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    /* Reveal sections as they scroll into view. */
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (still || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
      );
      targets.forEach((el) => observer.observe(el));
      cleanups.push(() => observer.disconnect());
    }

    /* The needle under the header sews a running stitch as the page is read.
       Holes sit every 22px starting at 11px; the needle rides above the cloth
       across one gap and dips below it across the next. */
    const track = document.querySelector<HTMLElement>(".progress");
    const PITCH = 22;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty("--scroll", progress.toFixed(4));
      if (!track) return;
      const x = 11 + progress * Math.max(0, track.clientWidth - 100);
      const phase = ((x - 11) / PITCH) * Math.PI;
      const lift = still ? 0 : -Math.sin(phase) * 4.5;
      const tilt = still ? -9 : -Math.cos(phase) * 15;
      track.style.setProperty("--needle-x", `${x.toFixed(2)}px`);
      track.style.setProperty("--needle-y", `${lift.toFixed(2)}px`);
      track.style.setProperty("--needle-tilt", `${tilt.toFixed(2)}deg`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    });

    /* The hero butterfly takes off and settles again when touched. */
    const butterfly = document.querySelector<SVGGElement>(".butterfly");
    if (butterfly && !still) {
      const flutter = () => {
        if (butterfly.classList.contains("flutter")) return;
        butterfly.classList.add("flutter");
      };
      const settle = (e: AnimationEvent) => {
        if (e.animationName === "hop") butterfly.classList.remove("flutter");
      };
      butterfly.addEventListener("pointerenter", flutter);
      butterfly.addEventListener("click", flutter);
      butterfly.addEventListener("animationend", settle);
      cleanups.push(() => {
        butterfly.removeEventListener("pointerenter", flutter);
        butterfly.removeEventListener("click", flutter);
        butterfly.removeEventListener("animationend", settle);
      });
    }

    /* The drawing card leans toward the pointer, like a sheet on a desk. */
    const card = document.querySelector<HTMLElement>(".course-photo.abcd");
    if (card && !still && window.matchMedia("(hover: hover)").matches) {
      const lean = (e: PointerEvent) => {
        const box = card.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        card.style.setProperty("--tilt-x", `${(-y * 9).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(x * 11).toFixed(2)}deg`);
      };
      const rest = () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      };
      card.addEventListener("pointermove", lean);
      card.addEventListener("pointerleave", rest);
      cleanups.push(() => {
        card.removeEventListener("pointermove", lean);
        card.removeEventListener("pointerleave", rest);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
