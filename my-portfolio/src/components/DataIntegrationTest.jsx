/**
 * Data Integration Test Component
 * 
 * This component validates that all data files can be imported and used
 * simultaneously without circular dependencies or integration issues.
 * This serves as a practical integration test for the data architecture.
 */

import { personalInfo, skills, projects, experience } from "../data/index.js";

export function DataIntegrationTest() {
  // Verify all data is accessible and has expected structure
  const validations = {
    personalInfoLoaded:
      personalInfo &&
      personalInfo.name &&
      personalInfo.title &&
      personalInfo.email,
    skillsLoaded:
      skills &&
      Object.keys(skills).length >= 2 &&
      Object.values(skills).every((category) => Array.isArray(category)),
    projectsLoaded:
      projects &&
      Array.isArray(projects) &&
      projects.length >= 3,
    experienceLoaded:
      experience &&
      Array.isArray(experience.workExperience) &&
      Array.isArray(experience.education),
  };

  const allValid = Object.values(validations).every((v) => v === true);

  return (
    <div style={{ padding: "20px", fontFamily: "monospace" }}>
      <h2>Data Integration Test</h2>

      <div style={{ marginBottom: "20px" }}>
        <p>
          <strong>Personal Info:</strong>{" "}
          {validations.personalInfoLoaded ? "✓ PASS" : "✗ FAIL"}
        </p>
        <details>
          <summary>Details</summary>
          <pre>{JSON.stringify(personalInfo, null, 2)}</pre>
        </details>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <p>
          <strong>Skills:</strong> {validations.skillsLoaded ? "✓ PASS" : "✗ FAIL"}
        </p>
        <details>
          <summary>Details</summary>
          <ul>
            {Object.entries(skills).map(([category, skillList]) => (
              <li key={category}>
                {category}: {skillList.length} skills
              </li>
            ))}
          </ul>
        </details>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <p>
          <strong>Projects:</strong>{" "}
          {validations.projectsLoaded ? "✓ PASS" : "✗ FAIL"}
        </p>
        <details>
          <summary>Details</summary>
          <ul>
            {projects.map((project) => (
              <li key={project.id}>
                {project.title} ({project.status || "No status"})
              </li>
            ))}
          </ul>
        </details>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <p>
          <strong>Experience:</strong>{" "}
          {validations.experienceLoaded ? "✓ PASS" : "✗ FAIL"}
        </p>
        <details>
          <summary>Details</summary>
          <p>
            Work Experience: {experience.workExperience.length} entries
            <br />
            Education: {experience.education.length} entries
          </p>
        </details>
      </div>

      <hr />
      <p>
        <strong>Integration Status:</strong>{" "}
        {allValid ? "✓ ALL TESTS PASS" : "✗ SOME TESTS FAIL"}
      </p>
    </div>
  );
}
