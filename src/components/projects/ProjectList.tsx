import type { CSSProperties } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/lib/projectHelpers";

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project, index) => (
        <li
          key={project.id}
          className="project-in h-full"
          style={{ "--i": Math.min(index, 7) } as CSSProperties}
        >
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
