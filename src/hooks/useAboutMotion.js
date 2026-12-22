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

function animateJournal(journal) {
  const deck = journal.querySelector(".journal-pages");
  const pages = Array.from(deck.children);
  const tab = () => pages[0].querySelector("h3").offsetHeight;
  const pin = () => parseFloat(getComputedStyle(pages[0]).top) || 0;
  function checkFit() {
    const tallest = Math.max(...pages.map(page => page.offsetHeight));
    const fits = tallest + tab() * (pages.length - 1) <= window.innerHeight * .88;
    if (fits !== journal.classList.contains("is-stacked")) {
      journal.classList.toggle("is-stacked", fits);
      ScrollTrigger.refresh();
    }
  }
  checkFit();
  const observer = new ResizeObserver(checkFit);
  pages.forEach(page => observer.observe(page));
  window.addEventListener("resize", checkFit);

  pages.forEach((page, index) => {
    // Measure from the deck because sticky pages move relative to their natural positions.
    const startY = () => pages.slice(0, index).reduce((y, item) =>
      y + item.offsetHeight + parseFloat(getComputedStyle(deck).rowGap), 0);
    const landing = () => journal.classList.contains("is-stacked") ? pin() + index * tab() : 0;
    const trigger = {
      trigger: deck, scrub: .18,
      start: () => "top+=" + startY() + " 94%",
      end: () => "top+=" + startY() + " " + Math.max(landing() + 50, window.innerHeight * .4),
    };
    gsap.timeline({ scrollTrigger: trigger })
      .fromTo(page.querySelector("p"), { backgroundPositionY: "100%" },
        { backgroundPositionY: "0%", ease: "none", duration: 1 }, 0)
      .from(page.querySelector(".specimen"), { scale: .45, rotation: -14, autoAlpha: 0, duration: .55 }, .45);

    if (index) {
      gsap.to(pages[index - 1].querySelector(".journal-paper"), {
        scale: () => journal.classList.contains("is-stacked") ? .97 : 1, ease: "none",
        scrollTrigger: { ...trigger, invalidateOnRefresh: true,
          end: () => "top+=" + startY() + " " + landing() },
      });
    }
  });
  return () => {
    observer.disconnect();
    window.removeEventListener("resize", checkFit);
    journal.classList.remove("is-stacked");
  };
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

      const cleanupJournal = animateJournal(root.querySelector(".journal"));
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
      return cleanupJournal;
    }, scope);
    return () => media.revert();
  }, { scope });
}
