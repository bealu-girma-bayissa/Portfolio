import { useInView } from '../hooks/useInView.js';

/**
 * Wraps children with a fade-in-up animation when they enter the viewport.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} props.className - Extra classes on the wrapper div
 * @param {number} props.delay - Tailwind delay class suffix, e.g. 100 → 'delay-100'
 * @param {string} props.animation - 'fade-in-up' | 'fade-in'
 */
function AnimatedSection({
  children,
  className = '',
  delay = 0,
  animation = 'fade-in-up',
}) {
  const { ref, isVisible } = useInView({ threshold: 0.1 });

  const delayStyle = delay ? { transitionDelay: `${delay}ms`, animationDelay: `${delay}ms` } : {};

  return (
    <div
      ref={ref}
      style={delayStyle}
      className={`transition-all duration-700 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : animation === 'fade-in-up'
          ? 'opacity-0 translate-y-6'
          : 'opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default AnimatedSection;

