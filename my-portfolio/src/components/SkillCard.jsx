/**
 * Skill or technology display card with colored proficiency badge
 * @param {Object} props
 * @param {string} props.name - Skill/technology name
 * @param {string} props.icon - Optional icon component or emoji
 * @param {string} props.level - Optional proficiency level
 * @param {string} props.category - Optional category tag
 */
function SkillCard({
  name,
  icon = null,
  level = '',
  category = '',
  className = '',
}) {
  const levelBadge = {
    Expert:       { bg: 'bg-emerald-100', text: 'text-emerald-700' },
    Advanced:     { bg: 'bg-blue-100',    text: 'text-blue-700'    },
    Intermediate: { bg: 'bg-amber-100',   text: 'text-amber-700'   },
    Beginner:     { bg: 'bg-slate-100',   text: 'text-slate-600'   },
  };

  const badge = level ? (levelBadge[level] ?? { bg: 'bg-primary-100', text: 'text-primary-700' }) : null;

  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 p-4 hover:border-primary-500 hover:shadow-md transition-all duration-200 group ${className}`}
    >
      <div className="flex items-center gap-3">
        {icon && (
          <div className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{name}</h3>
          {category && (
            <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-primary-100 text-primary-700 rounded">
              {category}
            </span>
          )}
        </div>
        {badge && (
          <span className={`flex-shrink-0 px-2 py-0.5 text-xs font-semibold rounded-full ${badge.bg} ${badge.text}`}>
            {level}
          </span>
        )}
      </div>
    </div>
  );
}

export default SkillCard;
