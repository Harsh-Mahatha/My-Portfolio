import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const stops = [
  { at: 0, inset: 44, name: "masked" }, { at: .25, inset: 33, name: "opening" },
  { at: .55, inset: 12.5, name: "expanding" }, { at: .85, inset: 0, name: "open" },
];

export default function CareerOpening({ home }) {
  const track = useRef(null);
  useEffect(() => {
    const root = home.current;
    const scene = track.current;
    const query = matchMedia("(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    function update() {
      frame = 0;
      if (!query.matches || !CSS.supports("mask-image", "linear-gradient(transparent, black)")) {
        delete scene.dataset.motion;
        root.style.removeProperty("--hero-offset");
        return;
      }
      scene.dataset.motion = "on";
      const travel = scene.offsetHeight - scene.querySelector(".sticky").offsetHeight;
      const progress = Math.max(0, Math.min(1, -scene.getBoundingClientRect().top / Math.max(1, travel)));
      const index = stops.findLastIndex(stop => progress >= stop.at);
      const start = stops[index], end = stops[index + 1] || start;
      const fraction = (progress - start.at) / (end.at - start.at || 1);
      scene.dataset.variant = start.name;
      scene.style.setProperty("--inset", (start.inset + fraction * (end.inset - start.inset)) + "%");
      scene.style.setProperty("--progress", progress);
      root.style.setProperty("--hero-offset", Math.min(1, window.scrollY / innerHeight));
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    query.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      query.removeEventListener("change", schedule);
    };
  }, [home]);
  return <section id="origins" ref={track} className="scene"><div className="scene-frame"><div className="sticky">
    <div className="origin-copy"><p className="meta">December 2023</p><h2>It began with a jump.</h2><p>Captain Cliffs was my first complete game. I drew the pixels, laid out the tiles and taught a character how to jump.</p><Link to="/projects/platformer-2d">Explore Captain Cliffs ↗</Link></div>
    <div className="origin-media"><img className="game" src="/Images/CC.png" alt="Captain Cliffs, Harsh’s first 2D platformer" width="960" height="540" /><div className="echo" aria-hidden="true"><img src="/Images/Me.jpg" alt="" /></div></div>
  </div></div></section>;
}
