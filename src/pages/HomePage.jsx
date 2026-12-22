import { useRef } from "react";
import { Link } from "react-router-dom";
import CareerOpening from "../components/organisms/CareerOpening";
import { projects } from "../data/projects";
import usePortfolioMotion from "../hooks/usePortfolioMotion";

export default function HomePage() {
  const home = useRef(null);
  usePortfolioMotion(home);
  return (
    <div ref={home}>
      <CareerOpening />
      <div className="wrap">
        <section className="profile">
          <div>
            <p className="meta">Game development to full stack</p>
            <h2>
              Love for games led me to coding. Along the way, I fell in love
              with web development. Today, I’m building XLChess.
            </h2>
            <div className="actions">
              <Link className="button primary" to="/projects">
                View My Work
              </Link>
              <Link className="text-link" to="/about">
                About Me
              </Link>
              <Link className="text-link" to="/contact">
                Get In Touch
              </Link>
              <a
                className="text-link"
                href="/Downloads/Harsh Mahatha's Resume.pdf"
                download
              >
                Resume ↓
              </a>
            </div>
          </div>
        </section>
        <dl className="stats">
          {[
            [projects.length + "+", "Projects Completed"],
            ["2+", "Years Experience"],
            ["10+", "Technologies"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
