import { useOutletContext } from "react-router-dom";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import useReducedMotion from "../hooks/useReducedMotion";
import ProjectCard from "../components/molecules/ProjectCard";
import ProjectGallery from "../components/organisms/ProjectGallery";
import { projects } from "../data/projects";
import "./ProjectsPage.css";

function ArchiveCorners() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const bird = useTransform(scrollY, [0, 240], ["0%", "105%"]);
  const fern = useTransform(scrollY, [0, 360], ["0%", "-105%"]);
  return (
    <div className="archive-corners" aria-hidden="true">
      <Motion.img className="archive-bird" src="/Images/projects/sunbird.webp" alt=""
        width="680" height="453" style={{ x: reduced ? 0 : bird }} />
      {!reduced && <Motion.img className="archive-fern" src="/Images/projects/fern.webp" alt=""
        width="400" height="500" style={{ x: fern }} />}
    </div>
  );
}

export default function ProjectsPage() {
  const [selected, setSelected] = useOutletContext();
  return (
    <>
      <ArchiveCorners />
      <div className="project-archive">
        <header className="archive-heading">
          <h1>My Projects</h1>
          <p>From pixel art and racing games to the software my family uses to send an invoice.</p>
        </header>
        <ProjectGallery projects={projects} selected={selected} onSelect={setSelected} />
        <ProjectCard project={selected} />
      </div>
    </>
  );
}
