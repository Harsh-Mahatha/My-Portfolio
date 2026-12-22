import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Keep the same polygon vertices at both ends so the stepped edge interpolates.
function pixelEdge(offset) {
  const steps = [2, 7, 4, 5, 1, 3, 8, 2, 0, 3, 5, 2, 6, 4, 8, 5, 1, 2, 4, 7];
  const edge = steps.map((x, i) => `${x + offset}% ${i * 5}%, ${x + offset}% ${i * 5 + 5}%`);
  return `polygon(100% 0%, ${edge.join(",")}, 100% 100%)`;
}

export default function useAboutMotion(scope) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 580px)", () => {
      const root = scope.current;
      const track = root.querySelector(".valley-track");
      const scrollTrigger = { trigger: track, start: "top top", end: "bottom bottom", scrub: .24 };
      gsap.timeline({ scrollTrigger, defaults: { ease: "none" } })
        .fromTo(".pixels", { clipPath: pixelEdge(-9) }, { clipPath: pixelEdge(101), duration: 1 })
        .to(".valley-print img", { yPercent: -9, duration: 1 }, 0);

      for (const image of root.querySelectorAll(".essay img")) {
        gsap.from(image, { clipPath: "inset(0 49%)", rotation: -8,
          scrollTrigger: { trigger: image, start: "top 92%", end: "center 66%", scrub: .2 } });
      }
      const journey = root.querySelector(".journey");
      gsap.fromTo(".trail-segment", { clipPath: "inset(0 0 100% 0)" }, {
        clipPath: "inset(0 0 0% 0)", ease: "none",
        scrollTrigger: { trigger: journey, start: "top 70%", end: "clamp(bottom 70%)", scrub: true } });
      for (const sprig of journey.querySelectorAll(".sprig")) {
        gsap.from(sprig, { scale: 0, rotation: -60, transformOrigin: "50% 50%",
          scrollTrigger: { trigger: sprig.parentElement, start: "top 70%", end: "clamp(+=100)", scrub: .25 } });
      }
      for (const row of journey.querySelectorAll(".skills .record")) {
        gsap.from(row, { clipPath: "inset(0 100% 0 0)",
          scrollTrigger: { trigger: row, start: "top 95%", end: "top 76%", scrub: .2 } });
      }
    }, scope);
    return () => media.revert();
  }, { scope });
}
