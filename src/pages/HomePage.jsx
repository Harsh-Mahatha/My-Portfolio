import { Link } from "react-router-dom";
import { useRef } from "react";
import Experience from "../components/molecules/Experience";
import ProjectCard from "../components/molecules/ProjectCard";
import CareerOpening from "../components/organisms/CareerOpening";
import { projects } from "../data/projects";

export default function HomePage() {
  const home = useRef(null);
  return <div ref={home}><section className="hero">
    <div className="identity"><p className="meta occupation">Full Stack Developer</p>
      <h1><span>Harsh<br/><i>Mahatha.</i></span></h1>
      <p className="hero-story">I started with pixel art and a platformer. Today I lead the team building XLChess.</p>
      <p className="stack">React.js <b>/</b> Vue.js <b>/</b> Node.js <b>/</b> PostgreSQL</p>
      <div className="actions"><Link className="button primary" to="/projects">View My Work ↗</Link><Link className="button" to="/contact">Get In Touch</Link><a className="text-link" href="/Downloads/Harsh Mahatha's Resume.pdf" download>Resume ↓</a></div>
    </div>
    <figure className="photo"><div className="photo-frame"><img src="/Images/Me.jpg" alt="Harsh Mahatha" width="1080" height="1080" /></div>
      <figcaption><span>Harsh Mahatha</span><span>New Delhi, India</span></figcaption></figure>
  </section>
  <div className="scroll-line"><a href="#origins">↓ &nbsp; Scroll through my story</a><span>Game development to full stack</span></div>
  <CareerOpening home={home} /><Experience />
  <section><div className="section-head"><h2>Featured Projects</h2><Link to="/projects">View All →</Link></div>{projects.slice(0, 4).map(project => <ProjectCard project={project} key={project.id} />)}</section>
  <dl className="stats">{[[projects.length + "+", "Projects Completed"], ["2+", "Years Experience"], ["10+", "Technologies"]].map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>;
}
