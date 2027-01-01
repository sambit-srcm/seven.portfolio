import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className="section container">
      <h2 className="sectionTitle">Some things I&apos;ve built</h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
