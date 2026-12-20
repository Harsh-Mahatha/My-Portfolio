import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const url = "/projects/" + project.id;
  return <article className="project-row">
    {project.image && <Link className="project-media" to={url} aria-label={"View " + project.title}><img src={project.image} alt={project.title + " screenshot"} width="960" height="540" loading="lazy" /></Link>}
    <div><p className="meta">{project.date} · {project.status}</p>
      <h3><Link to={url}>{project.title}</Link></h3><strong>{project.subtitle}</strong>
      <p>{project.description}</p><p className="small">{project.tech.join(" / ")}</p>
      <Link className="text-link" to={url}>View Project ↗</Link>
    </div>
  </article>;
}
