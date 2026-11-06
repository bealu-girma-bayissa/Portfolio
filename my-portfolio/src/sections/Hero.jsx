import { personalInfo } from "../data/personalInfo.js";
import SocialLinks from "../components/SocialLinks.jsx";
import Button from "../components/Button.jsx";
import profileImg from "../assets/profile.png";

export function Hero() {
  const techPills = ["Python", "Data Science", "React", "Node.js", "PostgreSQL", "Machine Learning"];
  const avatarSrc = personalInfo.avatar || profileImg;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white px-4 py-20 overflow-hidden"
    >
      {/* Subtle background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* Glow accent */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary-600 opacity-15 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto text-center pt-8">
        {/* Status / University Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/25 text-primary-300 text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Haramaya University • Software Engineering</span>
        </div>

        {/* Profile Avatar / Photo */}
        <div className="flex justify-center mb-6">
          <div className="relative group cursor-pointer">
            {/* Animated Glow Aura */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary-500 via-indigo-500 to-violet-500 opacity-60 blur-lg group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 ease-out pointer-events-none" />
            
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={personalInfo.name}
                className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover shadow-2xl border-2 border-white/20 select-none transition-all duration-300 ease-out group-hover:scale-125 group-hover:border-primary-400 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]"
              />
            ) : (
              <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-3xl font-bold text-white shadow-xl ring-4 ring-primary-500/30 select-none transition-all duration-300 ease-out group-hover:scale-125">
                {personalInfo.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
            )}
          </div>
        </div>

        {/* Greeting */}
        <p className="text-lg md:text-xl text-slate-300 font-medium mb-2 flex items-center justify-center gap-2">
          <span>Hi</span>
          <span className="inline-block animate-wave origin-bottom-right">👋</span>
          <span>I'm</span>
        </p>

        {/* Main Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-3 tracking-tight">
          {personalInfo.name}
        </h1>

        {/* Title */}
        <p className="text-2xl md:text-3xl text-primary-400 font-semibold mb-4">
          {personalInfo.title}
        </p>

        {/* Tagline / Bio */}
        <p className="text-lg md:text-xl text-slate-300 mb-6 leading-relaxed max-w-2xl mx-auto font-normal">
          {personalInfo.shortBio}
        </p>

        {/* Core Tech Stack Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-xl mx-auto">
          {techPills.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800/80 border border-slate-700 text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Button as="a" href="#projects" variant="primary" size="lg">
            View My Work
          </Button>
          <Button as="a" href="#contact" variant="secondary" size="lg">
            Get In Touch
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center mb-12">
          <SocialLinks
            github={personalInfo.github}
            linkedin={personalInfo.linkedin}
            email={personalInfo.email.replace('mailto:', '')}
            size="lg"
            variant="default"
          />
        </div>

        {/* Scroll-down cue */}
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="inline-flex flex-col items-center text-slate-500 hover:text-slate-300 transition-colors duration-200 group"
        >
          <span className="text-xs uppercase tracking-widest mb-1.5 font-medium">Scroll</span>
          <span className="text-2xl animate-bounce-slow group-hover:text-primary-400 transition-colors">↓</span>
        </a>
      </div>
    </section>
  );
}
