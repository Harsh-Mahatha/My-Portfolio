import { useEffect, useRef } from "react";
import { motion as Motion } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotion";
import { Link } from "react-router-dom";
const web = "/Images/projects/web.webp";
const games = "/Images/projects/games.webp";

const covers = {
  "online-invoicing": [web, "0% 0%"],
  "Nuxt-ecommerce": [web, "100% 0%"],
  Dimension: [web, "0% 100%"],
  "bazaar-broker": [web, "100% 100%"],
  "escape-ai": [games, "0% 0%"],
  "car-racing": [games, "100% 0%"],
  "platformer-2d": [games, "0% 100%"],
};

function Painting({ project }) {
  if (!covers[project.id]) return <img className="painting-crop" src={project.image} alt="" />;
  const [sheet, position] = covers[project.id];
  return <span aria-hidden="true" className="painting-crop">
    <span className="painting-tile" style={{ backgroundImage: `url(${sheet})`, backgroundPosition: position }} />
  </span>;
}

function Scramble({ text }) {
  const output = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = output.current;
    if (reduced) {
      element.textContent = text;
      return;
    }
    const symbols = "▒░▥▧▱▮/+*";
    const start = performance.now();
    const timer = setInterval(() => {
      const progress = Math.min(1, (performance.now() - start) / 520);
      const count = Math.floor(progress * text.length);
      element.textContent = Array.from(text, (letter, i) => {
        if (letter === " " || i < count) return letter;
        return i < count + 10 ? symbols[Math.floor(Math.random() * symbols.length)] : " ";
      }).join("");
      if (progress === 1) clearInterval(timer);
    }, 37);
    return () => clearInterval(timer);
  }, [text, reduced]);
  return <span className="scramble" aria-hidden="true" ref={output}>{text}</span>;
}

export default function ProjectGallery({ projects, selected, onSelect }) {
  const reduced = useReducedMotion();
  return (
    <section className="gallery" aria-label="Project gallery">
      <div className="gallery-strip">
        {projects.map((project, index) => (
          <Link key={project.id} className="gallery-cover" to={"/projects/" + project.id}
            aria-label={project.title} data-selected={selected.id === project.id}
            onFocus={() => onSelect(project)}
            onPointerMove={event => {
              if (event.pointerType === "mouse" && !event.buttons) {
                onSelect(project);
              }
            }}>
            <span className="plate-number">{String(index + 1).padStart(2, "0")}</span>
            <Painting project={project} />
          </Link>
        ))}
      </div>
      <div className="archive-caption">
        <div className="caption-line">
          <Motion.span key={selected.id} initial={{ scaleX: reduced ? 1 : 0 }} animate={{ scaleX: 1 }}
            transition={{ type: "spring", duration: 0.6, bounce: 0.3 }} />
          <Scramble text={selected.title.toUpperCase()} />
        </div>
        <p>{selected.subtitle}</p>
        <Link className="text-link" to={"/projects/" + selected.id} aria-label={"View " + selected.title}>
          View Project ↗
        </Link>
      </div>
    </section>
  );
}
