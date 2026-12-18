import { useParams, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(item => item.id === id);
  function back() {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/projects");
  }
  if (!project) return <section className="intro"><h1>Project not found</h1><button onClick={back}>Go Back</button></section>;
  return <article className="detail"><button className="back" onClick={back}>← Back to Projects</button>
    <p className="meta">{project.date} · {project.status}</p><h1>{project.title}</h1>
    <p className="lead">{project.subtitle}</p><p>{project.overview}</p>
    {project.videoUrl && <video src={project.videoUrl} poster={project.image} controls playsInline preload="none" aria-label={project.title + " demonstration"} />}
    <div className="spread"><h2>Technologies Used</h2><p>{project.tech.join(" / ")}</p></div>
    <div className="spread"><h2>Key Features</h2><ul>{project.keyFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
    {project.liveUrl && <a className="button" href={project.liveUrl.startsWith("http") ? project.liveUrl : "https://" + project.liveUrl} target="_blank" rel="noreferrer">Live ↗</a>}
    {project.downloadUrl === "#" ? <button disabled>Download Coming soon</button> : project.downloadUrl && <a className="button" href={project.downloadUrl} download>Download ↓</a>}
  </article>;
}
