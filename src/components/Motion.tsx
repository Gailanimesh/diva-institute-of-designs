"use client";

import { useEffect } from "react";

/* Drives the page's interactive motion. Renders nothing itself: it watches
   scrolling and the pointer, and sets classes, attributes and CSS variables
   that the stylesheet animates. */

/* Running-stitch geometry for the header. Holes sit every PITCH px starting
   at FIRST_HOLE; the needle travels a smooth wave through them. */
const PITCH = 22;
const FIRST_HOLE = 11;
const WAVE = 5.5;
const NEEDLE_ROOM = 92;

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

    /* The needle sews along the header as the page is read. Scrolling sets
       where the needle should be; each frame it glides part of the way there,
       so the motion stays fluid even when the scroll arrives in jumps. */
    const track = document.querySelector<HTMLElement>(".progress");
    const sewn = track?.querySelector<SVGLineElement>(".thread-sewn");
    const live = track?.querySelector<SVGPathElement>(".thread-live");
    let target = 0;
    let current = -1;
    let frame = 0;

    const draw = (progress: number) => {
      if (!track) return;
      const mid = track.clientHeight / 2;
      const span = Math.max(0, track.clientWidth - NEEDLE_ROOM);
      const x = FIRST_HOLE + progress * span;
      const phase = ((x - FIRST_HOLE) / PITCH) * Math.PI;
      /* Above the cloth across one gap, below it across the next. */
      const y = still ? 0 : -Math.sin(phase) * WAVE;
      /* The needle leans into its path: nose up as it climbs out of a hole,
         nose down as it goes in. Softened, since the needle is far longer
         than one stitch. */
      const slope = still ? -0.12 : -WAVE * (Math.PI / PITCH) * Math.cos(phase);
      const angle = ((Math.atan(slope) * 180) / Math.PI) * 0.3;
      track.style.setProperty("--needle-x", `${x.toFixed(2)}px`);
      track.style.setProperty("--needle-y", `${y.toFixed(2)}px`);
      track.style.setProperty("--needle-tilt", `${angle.toFixed(2)}deg`);

      /* Finished stitches end at the last hole the needle passed; from there
         a live length of thread follows the needle's eye. */
      const gap = Math.floor((x - FIRST_HOLE) / PITCH);
      const hole = FIRST_HOLE + gap * PITCH;
      sewn?.setAttribute("x2", hole.toFixed(2));
      if (live) {
        const sag = Math.min(3, (x - hole) * 0.12);
        live.setAttribute(
          "d",
          `M${hole.toFixed(2)} ${mid} Q${((hole + x) / 2).toFixed(2)} ${(mid + y * 0.35 + sag).toFixed(2)} ${x.toFixed(2)} ${(mid + y).toFixed(2)}`,
        );
        live.style.opacity = gap % 2 === 0 ? "1" : "0.38";
      }
    };

    const tick = () => {
      const distance = target - current;
      if (still || Math.abs(distance) < 0.0004) {
        current = target;
        frame = 0;
      } else {
        current += distance * 0.14;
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
    onScroll();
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
