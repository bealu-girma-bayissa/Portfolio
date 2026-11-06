/**
 * Shared constants for the portfolio application
 * Centralized values to avoid duplication and ensure consistency
 */

/**
 * Navigation section IDs and metadata
 * Used for navigation, active section detection, and smooth scrolling
 */
export const SECTIONS = [
  {
    id: 'hero',
    label: 'Home',
    path: '#hero',
  },
  {
    id: 'about',
    label: 'About',
    path: '#about',
  },
  {
    id: 'skills',
    label: 'Skills',
    path: '#skills',
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '#projects',
  },
  {
    id: 'experience',
    label: 'Experience',
    path: '#experience',
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '#contact',
  },
];

/**
 * Array of section IDs for easy iteration
 */
export const SECTION_IDS = SECTIONS.map((section) => section.id);

/**
 * Map section IDs to labels
 */
export const SECTION_LABELS = SECTIONS.reduce((acc, section) => {
  acc[section.id] = section.label;
  return acc;
}, {});

/**
 * Breakpoint values for responsive design
 * Matches Tailwind CSS breakpoints
 */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

/**
 * Animation durations (in seconds)
 */
export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.5,
  slow: 0.8,
  slower: 1.2,
};

/**
 * Z-index scale for layering
 */
export const Z_INDEX = {
  dropdown: 40,
  sticky: 50,
  fixed: 60,
  modalBackdrop: 70,
  modal: 80,
  popover: 90,
  tooltip: 100,
};

/**
 * Color palette constants
 */
export const COLORS = {
  primary: '#2563eb', // blue-600
  secondary: '#64748b', // slate-500
  success: '#16a34a', // green-600
  error: '#dc2626', // red-600
  warning: '#ea580c', // orange-600
  info: '#0891b2', // cyan-600
};

/**
 * Default page title and meta description
 */
export const PAGE_METADATA = {
  title: 'Bealu Girma | Data Science & Full-Stack Developer',
  description: 'Professional portfolio showcasing projects, skills, and experience.',
  author: 'Bealu Girma',
};
