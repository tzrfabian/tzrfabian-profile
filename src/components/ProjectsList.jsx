"use client";

import ProjectCard from "./ProjectCard";
import data from "../data/data.json";

export default function ProjectsList() {
  return (
    <div className="max-w-3xl animate-fadeslideup motion-reduce:animate-none">
      {data.projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
