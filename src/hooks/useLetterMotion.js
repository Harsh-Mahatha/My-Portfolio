import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { holdForPreloader } from "../preloader";

gsap.registerPlugin(useGSAP, MotionPathPlugin, ScrollTrigger);

export default function useLetterMotion(scope, sent) {
  const active = useRef(null);
  const entered = useRef(false);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      const root = scope.current;
      const bird = root.querySelector(".parrot");
      const flap = () => bird.classList.add("flying");
      const perch = () => bird.classList.remove("flying");
      const timeline = gsap.timeline();
      active.current = timeline;
      let release;

      if (!sent && !entered.current) {
        timeline.set(".envelope", { autoAlpha: 1, scale: 2.2 })
          .set(".flap", { rotationX: 165 })
          .from(".stationery", { yPercent: 12, scale: .55, opacity: 0, ease: "power3.out", duration: .72 })
          .to(".envelope", { autoAlpha: 0, y: 48, duration: .34 }, .08)
          .call(flap, [], 0)
          .from(".courier", { x: 160, y: -75, opacity: 0, duration: .8, ease: "power2.out" }, 0)
          .call(perch);
        if (root.getBoundingClientRect().top > window.innerHeight) {
          timeline.pause();
          ScrollTrigger.create({ trigger: root, start: "top 95%", once: true, onEnter: () => timeline.play() });
        } else {
          release = holdForPreloader(timeline);
        }
      } else if (sent) {
        // The shared pickup point is also the letter's transform origin.
        const { offsetWidth: w, offsetHeight: h } = root.querySelector(".stationery");
        const compact = window.innerWidth <= 700;
        const pickup = { x: w / 2 - root.querySelector(".courier").offsetLeft, y: .65 * h };
        const path = [{ x: -.16 * w, y: -h * .12 }, { x: w * (compact ? -.42 : -.72), y: h * .57 }];
        const flight = { duration: compact ? 1 : 1.45, ease: "power1.inOut", scale: .12 };
        timeline.fromTo(".postmark", { opacity: 0, scale: 1.9, rotation: 10 },
          { opacity: .86, scale: 1, rotation: -12, duration: .26, ease: "back.out(2)" })
          .to(".stationery", { scale: .19, duration: .58, ease: "power3.inOut" }, .33)
          .set(".envelope", { autoAlpha: 1 }, .77)
          .from(".flap", { rotationX: 175, duration: .35 }, .77)
          .set(".stationery", { autoAlpha: 0 }, .91)
          .call(flap, [], .52)
          .to(".courier", { motionPath: [{ x: 18, y: h * .34 }, pickup], duration: .72, ease: "power2.inOut" }, .52)
          .to(".envelope", { scale: .31, duration: .28 }, .96)
          .set(".envelope", { autoAlpha: 0 }, 1.24)
          .set(".parcel", { visibility: "visible" }, 1.24)
          .to(".courier", { ...flight, motionPath: path.map(p => ({ x: p.x + pickup.x, y: p.y + pickup.y })) }, 1.24)
          .to(".courier", { opacity: 0, duration: .22 }, "-=.22")
          .set(".parcel", { visibility: "hidden" })
          .call(perch)
          .set(".courier", { x: 0, y: 0, scale: 1 })
          .set(".postmark", { opacity: 0 })
          .to(".stationery", { autoAlpha: 1, scale: 1, duration: .4, ease: "power2.out" })
          .to(".courier", { opacity: 1, duration: .25 }, "-=.18");
      }
      return () => {
        release?.();
        perch();
        active.current = null;
      };
    }, scope);
    return () => media.revert();
  }, { scope, dependencies: [sent], revertOnUpdate: true });

  return () => {
    entered.current = true;
    active.current?.progress(1);
  };
}
