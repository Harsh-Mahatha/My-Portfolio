import { useState } from "react";
import ProjectCard from "../components/molecules/ProjectCard";
import ProjectGallery from "../components/organisms/ProjectGallery";
import { projects } from "../data/projects";
import "./ProjectsPage.css";

export default function ProjectsPage() {
  const [selected, setSelected] = useState(projects[0]);
  return (
    <div className="project-archive">
      <header className="archive-heading">
        <h1>My Projects</h1>
        <p>From pixel art and racing games to the software my family uses to send an invoice.</p>
      </header>
      <ProjectGallery projects={projects} selected={selected} onSelect={setSelected} />
      <ProjectCard project={selected} />
    </div>
  );
}
