import { projects } from "../data/projects.js";
import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import AnimatedSection from "../components/AnimatedSection.jsx";

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionHeading
            title="Featured Projects"
            description="A selection of projects I've built and contributed to"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 80}>
              <ProjectCard
                title={project.title}
                description={project.description}
                image={project.image}
                imageAlt={project.imageAlt}
                technologies={project.technologies}
                githubUrl={project.github}
                liveUrl={project.liveDemo}
                status={project.status}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
