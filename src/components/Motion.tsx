"use client";

import { useEffect } from "react";

/* Drives the page's interactive motion. Renders nothing itself: it watches
   scrolling and the pointer, and sets classes, attributes and CSS variables
   that the stylesheet animates. */

/* Weave geometry for the header. Holes sit every PITCH px starting at
   FIRST_HOLE; the thread arcs ARC px over one gap and under the next. */
const PITCH = 22;
const FIRST_HOLE = 11;
const ARC = 4.5;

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

    /* A thread weaves along the header as the page is read. Scrolling sets
       how far it should reach; each frame it glides part of the way there,
       so the motion stays fluid even when the scroll arrives in jumps. */
    const track = document.querySelector<HTMLElement>(".progress");
    const under = track?.querySelector<SVGPathElement>(".thread-under");
    const clip = track?.querySelector<SVGRectElement>(".thread-clip");
    const tip = track?.querySelector<SVGCircleElement>(".thread-tip");
    const glow = track?.querySelector<SVGCircleElement>(".thread-glow");
    let span = 0;
    let mid = 0;
    let target = 0;
    let current = -1;
    let frame = 0;

    /* Lay the whole weave out once; the clip then uncovers it. */
    const layout = () => {
      if (!track) return;
      mid = track.clientHeight / 2;
      const gaps = Math.max(1, Math.floor((track.clientWidth - 2 * FIRST_HOLE) / PITCH));
      span = gaps * PITCH;
      let above = "";
      let below = "";
      for (let i = 0; i < gaps; i++) {
        const x0 = FIRST_HOLE + i * PITCH;
        const lift = i % 2 === 0 ? -2 * ARC : 2 * ARC;
        const arc = `M${x0} ${mid}Q${x0 + PITCH / 2} ${mid + lift} ${x0 + PITCH} ${mid}`;
        if (i % 2 === 0) above += arc;
        else below += arc;
      }
      track
        .querySelectorAll(".thread-over, .thread-shadow, .thread-shine")
        .forEach((path) => path.setAttribute("d", above));
      under?.setAttribute("d", below);
    };

    const draw = (progress: number) => {
      if (!track) return;
      const x = FIRST_HOLE + progress * span;
      const gap = Math.min(Math.floor((x - FIRST_HOLE) / PITCH), span / PITCH - 1);
      const t = (x - FIRST_HOLE - gap * PITCH) / PITCH;
      const side = gap % 2 === 0 ? -1 : 1;
      const y = mid + side * 4 * ARC * t * (1 - t);
      clip?.setAttribute("width", x.toFixed(2));
      for (const dot of [tip, glow]) {
        dot?.setAttribute("cx", x.toFixed(2));
        dot?.setAttribute("cy", y.toFixed(2));
      }
      /* the leading end dims while it is behind the cloth */
      if (tip) tip.style.opacity = side < 0 ? "1" : "0.45";
    };

    const tick = () => {
      const distance = target - current;
      if (still || Math.abs(distance) < 0.0004) {
        current = target;
        frame = 0;
      } else {
        current += distance * 0.1;
        frame = requestAnimationFrame(tick);
      }
      draw(current);
    };

    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (current < 0) current = target;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    layout();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => {
      layout();
      onScroll();
      draw(current);
    };
    window.addEventListener("resize", onResize);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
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
