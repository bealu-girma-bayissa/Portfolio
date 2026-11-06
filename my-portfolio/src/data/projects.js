/**
 * Collection of portfolio projects
 * 
 * Each project object contains metadata for display on the portfolio:
 * - id: Unique identifier for keyed rendering
 * - title: Project name
 * - description: Short project description (1-2 sentences)
 * - technologies: Array of technology tags used (required, at least 1)
 * - github: GitHub repository URL (optional)
 * - liveDemo: Live demo or deployed URL (optional)
 * - image: Project thumbnail image path relative to public/ (optional)
 * - imageAlt: Accessibility alt text for image (required if image present)
 * - status: Project status - one of: "In Progress", "Live", "Completed" (optional)
 */
export const projects = [
  {
    id: "project-1-ml-analytics",
    title: "Data Analytics & ML Pipeline",
    description: "End-to-end machine learning and data analysis pipeline built with Python, Pandas, and Scikit-Learn. Features automated data preprocessing, statistical modeling, and interactive visualization plots.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib"],
    github: "https://github.com/bealu-girma-bayissa",
    status: "Completed"
  },
  {
    id: "project-2-fullstack-app",
    title: "Full-Stack Web Application",
    description: "Modern full-stack web application featuring responsive UI, secure RESTful API endpoints, and structured PostgreSQL database management with clean schema design.",
    technologies: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/bealu-girma-bayissa",
    status: "Live"
  },
  {
    id: "project-3-database-system",
    title: "Database Management & Query Engine",
    description: "Relational database architecture designed for optimal query performance, transaction integrity, and automated schema migrations using PostgreSQL and MySQL.",
    technologies: ["PostgreSQL", "MySQL", "SQLite", "Database Design", "SQL"],
    github: "https://github.com/bealu-girma-bayissa",
    status: "Completed"
  },
  {
    id: "project-4-dataviz-tool",
    title: "Data Visualization & Dashboard Tool",
    description: "Interactive data visualization interface generating dynamic charts and analytical reports to transform raw datasets into actionable insights.",
    technologies: ["React", "TypeScript", "Python", "Tailwind CSS", "Matplotlib"],
    github: "https://github.com/bealu-girma-bayissa",
    status: "In Progress"
  }
];
