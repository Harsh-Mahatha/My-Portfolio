import ProjectCard from "../components/molecules/ProjectCard";
import { projects } from "../data/projects";
import React from "react";
import BackgroundOrbs from "../components/atoms/BackgroundOrbs";

const ProjectsPage = () => {
  return (
    <div className="relative min-h-screen pt-24 pb-16 overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            My Projects
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A showcase of my development projects, from modern web applications
            to AI-powered gaming experiences.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
