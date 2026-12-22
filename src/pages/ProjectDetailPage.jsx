import { useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import FeatureWalkthrough from "../components/organisms/FeatureWalkthrough";
import useReducedMotion from "../hooks/useReducedMotion";
import useProjectMotion from "../hooks/useProjectMotion";
import "./ProjectDetailPage.css";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const index = projects.findIndex(item => item.id === id);
  if (index < 0) return <section className="intro"><h1>Project not found</h1><Link to="/projects">Go Back</Link></section>;
  return <ProjectStory key={id} project={projects[index]} next={projects[(index + 1) % projects.length]} />;
}

function ProjectStory({ project, next }) {
  const scope = useRef(null);
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  useProjectMotion(scope);

  function back() {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/projects", { viewTransition: !reduced });
  }

  return (
    <article ref={scope} className="detail">
      <button className="back" onClick={back}>← Back to Projects</button>
      <div className="demo-track">
        <div className="demo-stage">
          <header>
            <p className="meta">{project.date} · {project.status}</p>
            <h1>{project.title}</h1>
            <p className="lead">{project.subtitle}</p>
            <button className="back demo-jump" onClick={() => {
              const track = scope.current.querySelector(".demo-track");
              window.scrollBy({ top: track.getBoundingClientRect().bottom - track.firstElementChild.offsetHeight - 24,
                behavior: reduced ? "instant" : "smooth" });
            }}>View demo ↓</button>
          </header>
          <div className="demo-window">
            <img className="case-cover" src={`/Images/projects/${project.id}.webp`} alt=""
              style={{ viewTransitionName: `cover-${project.id}` }} />
            {project.videoUrl && <video id="demo" src={project.videoUrl} poster={project.image}
              controls playsInline preload="none" aria-label={project.title + " demonstration"} />}
          </div>
        </div>
      </div>
      <p className="overview">{project.overview}</p>
      <div className="spread"><h2>Technologies Used</h2><p>{project.tech.join(" / ")}</p></div>
      <FeatureWalkthrough project={project} />
      {project.liveUrl && <a className="button" href={project.liveUrl.startsWith("http") ? project.liveUrl : "https://" + project.liveUrl} target="_blank" rel="noreferrer">Live ↗</a>}
      {project.downloadUrl === "#" ? <button disabled>Download Coming soon</button> : project.downloadUrl && <a className="button" href={project.downloadUrl} download>Download ↓</a>}
      <Link replace className="next-project" to={"/projects/" + next.id} viewTransition={!reduced}>
        <div><span className="meta">Next project ↗</span><h2>{next.title}</h2></div>
        <img src={`/Images/projects/${next.id}.webp`} alt="" loading="lazy"
          style={{ viewTransitionName: `cover-${next.id}` }} />
      </Link>
    </article>
  );
}
