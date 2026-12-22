import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const closed = "polygon(100% 0%, 100% 18%, 100% 42%, 100% 66%, 100% 85%, 100% 100%, 100% 100%, 100% 0%)";
const open = "polygon(-9% 0%, -18% 18%, -4% 42%, -12% 66%, -2% 85%, -7% 100%, 100% 100%, 100% 0%)";

export default function useProjectMotion(scope) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width:900px) and (prefers-reduced-motion:no-preference) and (min-height:580px)",
      mobile: "(max-width:899px) and (prefers-reduced-motion:no-preference) and (min-height:580px)",
    }, ({ conditions }) => {
      const root = scope.current;
      const track = root.querySelector(".demo-track");
      const inset = () => parseFloat(getComputedStyle(track.firstElementChild).top);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: track, start: () => "top " + inset(), end: () => "+=" + (track.offsetHeight - track.firstElementChild.offsetHeight),
          scrub: .18, invalidateOnRefresh: true,
        },
      });
      const center = conditions.desktop ? 75 : 50;
      const windowMask = `polygon(${Array(8).fill(`${center}% 50%`).join(", ")})`;
      timeline.fromTo(conditions.desktop ? ".demo-stage header" : ".demo-jump",
        { clipPath: "inset(0% 0% 0% 0%)" },
        { clipPath: "inset(0% 100% 0% 0%)", xPercent: -5, autoAlpha: 0, duration: .38, ease: "power1.in" }, .09)
        .fromTo(".case-cover", { clipPath: "inset(0% 0%)" },
          { clipPath: "inset(50% 50%)", duration: .42, ease: "power2.inOut" }, .1)
        .fromTo(".demo-player", { clipPath: windowMask, scale: .84, visibility: "hidden" },
          { clipPath: open, scale: 1, visibility: "visible", duration: 1, ease: "power1.inOut" }, 0)
        .from(".demo-divider span", { scaleX: 0, duration: .28, ease: "power2.out" }, .72)
        .from(".demo-divider .sprig", { scale: 0, rotation: -50, transformOrigin: "center", duration: .24 }, .69);
      gsap.from(".next-project h2", { yPercent: 105, ease: "none",
        scrollTrigger: { trigger: ".next-project", start: "top bottom", end: "clamp(center 81%)", scrub: .2 } });
      gsap.from(".next-project img", { scale: .8, rotation: 6,
        scrollTrigger: { trigger: ".next-project", start: "top bottom", end: "clamp(center 82%)", scrub: .2 } });
    }, scope);
    media.add("(prefers-reduced-motion:no-preference) and (min-width:900px) and (min-height:580px)", () => {
      for (const scene of scope.current.querySelectorAll(".feature-scene:not(:first-child)")) {
        gsap.fromTo(scene.querySelector("img"), { clipPath: closed }, { clipPath: open, ease: "none",
          scrollTrigger: { trigger: scene.querySelector("div"), start: "top 70%", end: "top 44%", scrub: .2 } });
      }
    }, scope);
    return () => media.revert();
  }, { scope });
}
