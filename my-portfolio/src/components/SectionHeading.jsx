/**
 * Consistent section heading component with decorative accent bar
 * @param {Object} props
 * @param {string} props.title - Main heading text
 * @param {string} props.description - Optional subtitle/description (alias: subtitle)
 * @param {string} props.subtitle - Optional subtitle/description
 * @param {string} props.align - 'left' | 'center' | 'right'
 * @param {boolean} props.dark - Use light text colors for dark backgrounds
 */
function SectionHeading({
  title,
  description = '',
  subtitle = '',
  align = 'center',
  dark = false,
  className = '',
}) {
  const text = description || subtitle;

  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  const headingColor = dark ? 'text-white' : 'text-gray-900';
  const subColor = dark ? 'text-slate-300' : 'text-gray-600';

  return (
    <div className={`mb-12 flex flex-col ${alignmentClasses[align]} ${className}`}>
      <h2 className={`text-3xl md:text-4xl font-bold mb-3 ${headingColor}`}>
        {title}
      </h2>

      {/* Accent bar */}
      <div className="w-16 h-1 bg-primary-600 rounded-full mb-4" />

      {text && (
        <p className={`text-lg max-w-2xl ${subColor}`}>
          {text}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
