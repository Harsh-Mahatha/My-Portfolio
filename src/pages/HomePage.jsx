import { useRef } from "react";
import { Link } from "react-router-dom";
import Experience from "../components/molecules/Experience";
import ProjectCard from "../components/molecules/ProjectCard";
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
        <div className="actions post-scroll-actions">
          <Link className="button primary" to="/projects">View My Work</Link>
          <Link className="text-link" to="/contact">Get In Touch</Link>
          <a className="text-link" href="/Downloads/Harsh Mahatha's Resume.pdf" download>Resume ↓</a>
        </div>
        <section className="profile">
          <div>
            <p className="meta">Game development to full stack</p>
            <h2>I started with pixel art and a platformer. Today I lead the team building XLChess.</h2>
            <Link to="/projects/platformer-2d">Explore Captain Cliffs ↗</Link>
          </div>
          <figure>
            <img src="/Images/Me.jpg" alt="Harsh Mahatha" width="1080" height="1080" loading="lazy" />
            <figcaption><span>Harsh Mahatha</span><span>New Delhi, India</span></figcaption>
          </figure>
        </section>
        <Experience />
        <section className="featured">
          <div className="section-head"><h2>Featured Projects</h2><Link to="/projects">View All →</Link></div>
          {projects.slice(0, 4).map(project => <ProjectCard project={project} key={project.id} />)}
        </section>
        <dl className="stats">
          {[[projects.length + "+", "Projects Completed"], ["2+", "Years Experience"], ["10+", "Technologies"]].map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}
