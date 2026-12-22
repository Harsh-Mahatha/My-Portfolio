import { useEffect, useRef } from "react";
import { motion as Motion } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotion";
import { Link } from "react-router-dom";

const focalPoints = { "online-invoicing": "34%", "Nuxt-ecommerce": "75%" };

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
  const previewTap = useRef(null);
  return (
    <section className="gallery" aria-label="Project gallery">
      <div className="gallery-strip" style={{ "--gaps": projects.length - 1 }}>
        {projects.map((project, index) => (
          <Link viewTransition={!reduced} key={project.id} className="gallery-cover" to={"/projects/" + project.id}
            aria-label={project.title} data-selected={selected.id === project.id}
            onPointerDown={event => {
              // Touch can focus the link before click, so remember whether it was collapsed.
              previewTap.current = event.pointerType === "touch" && selected.id !== project.id
                ? project.id : null;
            }}
            onPointerCancel={() => { previewTap.current = null; }}
            onFocus={() => onSelect(project)}
            onClick={event => {
              if (previewTap.current === project.id && event.detail > 0) {
                event.preventDefault();
                onSelect(project);
              }
              previewTap.current = null;
            }}
            onPointerMove={event => {
              if (event.pointerType === "mouse" && !event.buttons) {
                onSelect(project);
              }
            }}>
            <span className="plate-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="painting-crop" style={{
              viewTransitionName: selected.id === project.id ? `cover-${project.id}` : "none",
              "--focus": focalPoints[project.id],
            }}>
              <img src={`/Images/projects/${project.id}.webp`} alt="" />
            </span>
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
        <Link viewTransition={!reduced} className="text-link" to={"/projects/" + selected.id} aria-label={"View " + selected.title}>
          View Project ↗
        </Link>
      </div>
    </section>
  );
}
