import { useState, useEffect } from 'react';

/**
 * Hook to detect which section is currently visible in the viewport
 * Uses Intersection Observer for efficient detection
 * @param {Array<string>} sectionIds - Array of section IDs to observe
 * @returns {string} - ID of the currently active section
 */
export function useActiveSection(sectionIds = []) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    // Return early if no section IDs provided
    if (sectionIds.length === 0) return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    // Cleanup
    return () => {
      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeSection;
}
