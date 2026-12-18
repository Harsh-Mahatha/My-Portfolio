import ProjectCard from "../components/molecules/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  return <><div className="intro"><h1>My Projects</h1><p>From pixel art and racing games to the software my family uses to send an invoice.</p></div>
    {projects.map(project => <ProjectCard key={project.id} project={project} />)}
  </>;
}
