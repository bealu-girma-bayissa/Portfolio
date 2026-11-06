/**
 * Barrel export for all portfolio data
 * 
 * This module re-exports all data constants from individual data files,
 * enabling components to import data from a single entry point.
 * 
 * Supports both selective and bulk imports:
 * - Selective: import { personalInfo } from './data'
 * - Bulk: import { personalInfo, skills, projects, experience } from './data'
 * - Wildcard: import * as portfolioData from './data'
 * 
 * Components should prefer selective imports to minimize bundle size.
 * No data transformation occurs - this is a pure re-export module.
 */

export { personalInfo } from "./personalInfo.js";
export { skills } from "./skills.js";
export { projects } from "./projects.js";
export { experience } from "./experience.js";
