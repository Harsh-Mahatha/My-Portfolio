import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function animateValley(root) {
  const track = root.querySelector(".valley");
  const frame = track.querySelector(".landscape");
  const painting = frame.querySelector(".painting");
  const height = () => frame.clientHeight;
  const pan = () => -Math.max(0, painting.offsetWidth - frame.clientWidth) * 0.45;

  gsap.from([".occupation", ".identity p", "#identity"], {
    y: 22, opacity: 0, duration: 0.68, stagger: 0.08, ease: "power3.out",
  });

  // One normalized second maps to the entire sticky travel. Native scroll drives the playhead.
  const scene = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: track,
      start: "top top",
      end: () => "+=" + (track.offsetHeight - height()),
      scrub: 0.28,
      invalidateOnRefresh: true,
    },
  });

  // Both copies of the painting follow the same path, with the name between them.
  scene.fromTo(".painting", { y: () => height() * (frame.clientWidth < 600 ? 0.39 : 0.42) },
    { y: 0, duration: 0.21 }, 0)
    .to(".painting", { y: () => height() - painting.offsetHeight, duration: 0.79 }, 0.21)
    .to(".painting", { x: pan, duration: 0.36, ease: "sine.inOut" }, 0.24)
    .to(".painting", { x: 0, duration: 0.4, ease: "sine.inOut" }, 0.6)
    .to(".identity", { y: () => -height() * 0.36, autoAlpha: 0, duration: 0.108 }, 0)
    .to(".cue", { autoAlpha: 0, duration: 0.048 }, 0)
    .to("#identity span", { y: () => -height() * 0.09, duration: 0.21 }, 0)
    .fromTo(".cedar", { y: () => height() * 0.45 },
      { y: () => -height() * 0.65, scale: 3.4, duration: 0.265, ease: "sine.inOut" }, 0.025)
    .to(".branch", { xPercent: 100, y: () => -height() * 0.48, duration: 0.24, ease: "sine.inOut" }, 0.02)
    .fromTo(".flowers", { yPercent: 110, scale: 0.68 },
      { yPercent: 0, scale: 1, duration: 0.41, ease: "sine.inOut" }, 0.59);

  scene.fromTo(".story", { clipPath: "inset(50% 0%)", scale: 0.86 },
    { clipPath: "inset(0% 0%)", scale: 1, duration: 0.082, ease: "sine.inOut" }, 0.228)
    .to(".story", { opacity: 0, yPercent: -25, duration: 0.096, ease: "sine.inOut" }, 0.89)
    .from(".reading-progress", { scaleX: 0, duration: 0.64 }, 0.28);

  const [first, ...remaining] = frame.querySelectorAll(".story article");
  scene.from(first, { opacity: 0, yPercent: 12, duration: 0.055, ease: "sine.out" }, 0.25);
  remaining.forEach((article, index) => {
    const start = 0.424 + index * 0.23;
    // The two masks meet at the same moving edge, even when the reader pauses.
    scene.to(article.previousElementSibling, {
      clipPath: "inset(0% 0% 100% 0%)", duration: 0.075, ease: "sine.inOut",
    }, start).fromTo(article, { clipPath: "inset(100% 0% 0% 0%)" }, {
      clipPath: "inset(0% 0% 0% 0%)", duration: 0.075, ease: "sine.inOut",
    }, start);
  });
}

export default function usePortfolioMotion(scope) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-height: 580px) and (prefers-reduced-motion: no-preference)", () => {
      animateValley(scope.current);
      scope.current.querySelectorAll(".featured .project-media").forEach(frame => {
        gsap.fromTo(frame.querySelector("img"), { scale: 1.09, yPercent: 3 }, {
          scale: 1, yPercent: 0, ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "center center", scrub: true },
        });
      });
    }, scope);
    return () => media.revert();
  }, { scope });
}
