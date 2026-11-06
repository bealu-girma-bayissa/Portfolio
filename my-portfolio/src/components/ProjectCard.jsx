import Button from './Button';

function IconGitHub({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function IconExternalLink({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function IconCodeFolder({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
      <polyline points="9 13 7 15 9 17" />
      <polyline points="15 13 17 15 15 17" />
    </svg>
  );
}

/**
 * Project display card with image, description, and links
 * @param {Object} props
 * @param {string} props.title - Project title
 * @param {string} props.description - Short project description
 * @param {string} props.image - Project image URL
 * @param {string} props.imageAlt - Image alt text for accessibility
 * @param {Array<string>} props.technologies - Array of technology names
 * @param {string} props.githubUrl - GitHub repository URL (optional)
 * @param {string} props.liveUrl - Live demo URL (optional)
 * @param {string} props.status - Project status badge (optional)
 */
function ProjectCard({ 
  title,
  description,
  image = '',
  imageAlt = '',
  technologies = [],
  githubUrl = '',
  liveUrl = '',
  status = '',
  className = ''
}) {
  return (
    <article className={`bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-200/80 overflow-hidden transition-all duration-300 flex flex-col h-full group ${className}`}>
      {/* Project Image */}
      {image && (
        <div className="aspect-video bg-slate-100 overflow-hidden relative">
          <img 
            src={image} 
            alt={imageAlt || `${title} screenshot`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      )}
      
      {/* No image placeholder with developer gradient & icon */}
      {!image && (
        <div className="aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-primary-400 mb-2 border border-white/10">
            <IconCodeFolder />
          </div>
          <span className="text-white font-bold text-base line-clamp-1">
            {title}
          </span>
          <span className="text-slate-400 text-xs mt-1">Project Preview</span>
        </div>
      )}

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title and Status */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
            {title}
          </h3>
          {status && (
            <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full flex-shrink-0 ${
              status === 'Live' 
                ? 'bg-emerald-100 text-emerald-700' 
                : status === 'Completed'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-amber-100 text-amber-700'
            }`}>
              {status}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed flex-1">
          {description}
        </p>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {technologies.map((tech, index) => (
              <span 
                key={index}
                className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Action Links */}
        {(githubUrl || liveUrl) && (
          <div className="flex items-center gap-3 pt-4 border-t border-slate-100 mt-auto">
            {githubUrl && (
              <Button
                variant="outline"
                size="sm"
                as="a"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold"
                aria-label={`View ${title} on GitHub`}
              >
                <IconGitHub />
                <span>Code</span>
              </Button>
            )}
            {liveUrl && (
              <Button
                variant="primary"
                size="sm"
                as="a"
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold"
                aria-label={`View ${title} live demo`}
              >
                <span>Live Demo</span>
                <IconExternalLink />
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
