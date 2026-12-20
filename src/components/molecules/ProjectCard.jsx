import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const url = "/projects/" + project.id;
  return (
    <article className="selected-work">
      <Link to={url} aria-label={"Open " + project.title}>
        <img src={project.image} width="960" height="540" alt={project.title + " screenshot"} />
      </Link>
      <div>
        <p className="meta">{project.date} · {project.status}</p>
        <h2><Link to={url}>{project.title}</Link></h2>
        <p>{project.description}</p>
        <p className="small">{project.tech.join(" / ")}</p>
      </div>
    </article>
  );
}
