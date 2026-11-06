import { skills } from "../data/skills.js";
import SectionHeading from "../components/SectionHeading.jsx";
import SkillCard from "../components/SkillCard.jsx";
import AnimatedSection from "../components/AnimatedSection.jsx";

export function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionHeading
            title="Tech Stack"
            description="Languages, frameworks, databases, and DevOps tools I work with"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
          {categories.map(([category, skillList], catIndex) => (
            <AnimatedSection key={category} delay={catIndex * 80}>
              <div className="h-full bg-slate-50/70 p-6 rounded-2xl border border-slate-100">
                <h3 className="text-base font-bold text-slate-900 mb-5 uppercase tracking-wider border-l-4 border-primary-600 pl-3">
                  {category}
                </h3>
                <div className="space-y-3">
                  {skillList.map((skill) => (
                    <SkillCard
                      key={skill.id}
                      name={skill.name}
                      icon={skill.icon}
                      level={skill.level}
                    />
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
