import { personalInfo } from "../data/personalInfo.js";
import SectionHeading from "../components/SectionHeading.jsx";
import AnimatedSection from "../components/AnimatedSection.jsx";

export function About() {
  const highlights = personalInfo.aboutHighlights || [
    { icon: "🎓", text: "5th Year Software Engineering Student" },
    { icon: "📊", text: "Focused on Data Science & Machine Learning" },
    { icon: "🌐", text: "Interested in Full-Stack Web Development" },
    { icon: "🧠", text: "Passionate about solving real-world problems using data" },
    { icon: "📍", text: "Based in Ethiopia" },
  ];

  const currentFocus = personalInfo.currentFocus || personalInfo.approach || [];

  return (
    <section id="about" className="py-20 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <SectionHeading title="About Me" />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 mt-6">
          {/* Left Column: Who I Am / Key Highlights */}
          <AnimatedSection delay={100}>
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm h-full">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span>Who I Am</span>
              </h3>
              <ul className="space-y-4">
                {highlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-3.5 text-slate-700 text-base md:text-lg">
                    <span className="text-2xl flex-shrink-0 select-none leading-none mt-0.5">
                      {item.icon}
                    </span>
                    <span className="font-medium leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Right Column: Current Focus */}
          <AnimatedSection delay={200}>
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm h-full">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span>Current Focus</span>
              </h3>
              <ul className="space-y-4">
                {currentFocus.map((focusItem, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-700 text-base md:text-lg">
                    <span className="mt-1.5 w-5 h-5 flex-shrink-0 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-primary-600 text-xs font-bold">✓</span>
                    </span>
                    <span className="leading-relaxed">{focusItem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
