import { experience } from "../data/experience.js";
import SectionHeading from "../components/SectionHeading.jsx";
import AnimatedSection from "../components/AnimatedSection.jsx";

/** Renders a single timeline entry */
function TimelineEntry({ children, index = 0 }) {
  return (
    <AnimatedSection delay={index * 100}>
      <div className="relative pl-8 border-l-2 border-primary-200">
        {/* Timeline node */}
        <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary-600 border-2 border-white shadow-sm" />
        {children}
      </div>
    </AnimatedSection>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <SectionHeading
            title="Experience & Education"
            description="My professional journey and learning milestones"
          />
        </AnimatedSection>

        <div className="mt-4">
          {/* Work Experience */}
          {experience.workExperience && experience.workExperience.length > 0 && (
            <div className="mb-16">
              <AnimatedSection>
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-2xl">💼</span>
                  <h3 className="text-2xl font-bold text-slate-900">Work Experience</h3>
                </div>
              </AnimatedSection>

              <div className="space-y-8">
                {experience.workExperience.map((work, index) => (
                  <TimelineEntry key={work.id} index={index}>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2 gap-2">
                      <div>
                        <h4 className="text-xl font-bold text-slate-900">{work.position}</h4>
                        <p className="text-primary-600 font-semibold">{work.company}</p>
                      </div>
                      <span className="flex-shrink-0 px-3 py-1 text-sm bg-slate-100 text-slate-600 rounded-full h-fit">
                        {work.startDate} — {work.endDate}
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed mb-3">{work.description}</p>
                    {work.achievements && work.achievements.length > 0 && (
                      <ul className="space-y-1.5">
                        {work.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-600">
                            <span className="mt-1.5 w-1.5 h-1.5 flex-shrink-0 rounded-full bg-primary-400" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </TimelineEntry>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {experience.education && experience.education.length > 0 && (
            <div>
              <AnimatedSection>
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-2xl">🎓</span>
                  <h3 className="text-2xl font-bold text-slate-900">Education</h3>
                </div>
              </AnimatedSection>

              <div className="space-y-8">
                {experience.education.map((edu, index) => (
                  <TimelineEntry key={edu.id} index={index}>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2 gap-2">
                      <div>
                        <h4 className="text-xl font-bold text-slate-900">{edu.degree}</h4>
                        <p className="text-primary-600 font-semibold">{edu.school}</p>
                        <p className="text-slate-500 text-sm">{edu.field}</p>
                      </div>
                      <span className="flex-shrink-0 px-3 py-1 text-sm bg-slate-100 text-slate-600 rounded-full h-fit">
                        {edu.graduationDate}
                      </span>
                    </div>
                    {edu.highlights && edu.highlights.length > 0 && (
                      <ul className="space-y-1.5 mt-3">
                        {edu.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-600">
                            <span className="mt-1.5 w-1.5 h-1.5 flex-shrink-0 rounded-full bg-primary-400" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </TimelineEntry>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
