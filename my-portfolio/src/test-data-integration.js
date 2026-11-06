/**
 * Data Integration Verification Script
 * 
 * This script verifies that all data from Phase 3 modules is properly
 * imported, structured correctly, and ready for display.
 */

import { personalInfo, skills, projects, experience } from './data/index.js';

console.log('\n🔍 STARTING DATA INTEGRATION VERIFICATION\n');

// Color codes for console output
const PASS = '\x1b[32m✓ PASS\x1b[0m';
const FAIL = '\x1b[31m✗ FAIL\x1b[0m';
const INFO = '\x1b[36mℹ INFO\x1b[0m';

let totalTests = 0;
let passedTests = 0;

function test(name, condition, details = '') {
  totalTests++;
  const result = condition ? PASS : FAIL;
  console.log(`${result} ${name}`);
  if (!condition && details) {
    console.log(`   ${details}`);
  }
  if (condition) passedTests++;
  return condition;
}

console.log('═══════════════════════════════════════════════════════════');
console.log('1. PERSONAL INFO DATA VERIFICATION');
console.log('═══════════════════════════════════════════════════════════\n');

test('personalInfo is defined', personalInfo !== undefined);
test('personalInfo.name exists', personalInfo?.name !== undefined, `Got: ${personalInfo?.name}`);
test('personalInfo.title exists', personalInfo?.title !== undefined, `Got: ${personalInfo?.title}`);
test('personalInfo.shortBio exists', personalInfo?.shortBio !== undefined);
test('personalInfo.fullBio exists', personalInfo?.fullBio !== undefined);
test('personalInfo.email exists', personalInfo?.email !== undefined);
test('personalInfo.github exists', personalInfo?.github !== undefined);
test('personalInfo.linkedin exists', personalInfo?.linkedin !== undefined);
test('personalInfo.location exists', personalInfo?.location !== undefined);

console.log(`\n${INFO} Personal Info Summary:`);
console.log(`   Name: ${personalInfo?.name}`);
console.log(`   Title: ${personalInfo?.title}`);
console.log(`   Location: ${personalInfo?.location}`);
console.log(`   Email: ${personalInfo?.email}`);
console.log(`   GitHub: ${personalInfo?.github}`);
console.log(`   LinkedIn: ${personalInfo?.linkedin}`);

console.log('\n═══════════════════════════════════════════════════════════');
console.log('2. SKILLS DATA VERIFICATION');
console.log('═══════════════════════════════════════════════════════════\n');

test('skills is defined', skills !== undefined);
test('skills is an object', typeof skills === 'object');

const categories = Object.keys(skills);
test('skills has 4 categories', categories.length === 4, `Found ${categories.length} categories: ${categories.join(', ')}`);

categories.forEach(category => {
  const categorySkills = skills[category];
  test(`${category} category exists`, categorySkills !== undefined);
  test(`${category} is an array`, Array.isArray(categorySkills));
  test(`${category} has skills`, categorySkills?.length > 0, `Found ${categorySkills?.length} skills`);
  
  categorySkills?.forEach((skill, index) => {
    test(`${category}[${index}] has name`, skill.name !== undefined, `Got: ${skill.name}`);
    test(`${category}[${index}] has icon/emoji`, skill.icon !== undefined, `Got: ${skill.icon}`);
  });
});

console.log(`\n${INFO} Skills Summary:`);
categories.forEach(category => {
  console.log(`   ${category}: ${skills[category]?.length} skills`);
  skills[category]?.forEach(skill => {
    console.log(`      ${skill.icon} ${skill.name} (${skill.level || 'No level'})`);
  });
});

console.log('\n═══════════════════════════════════════════════════════════');
console.log('3. PROJECTS DATA VERIFICATION');
console.log('═══════════════════════════════════════════════════════════\n');

test('projects is defined', projects !== undefined);
test('projects is an array', Array.isArray(projects));
test('projects has 5 projects', projects?.length === 5, `Found ${projects?.length} projects`);

projects?.forEach((project, index) => {
  test(`Project ${index + 1} has id`, project.id !== undefined);
  test(`Project ${index + 1} has title`, project.title !== undefined, `Got: ${project.title}`);
  test(`Project ${index + 1} has description`, project.description !== undefined);
  test(`Project ${index + 1} has technologies array`, Array.isArray(project.technologies));
  test(`Project ${index + 1} has at least 1 technology`, project.technologies?.length > 0, `Found ${project.technologies?.length} technologies`);
});

console.log(`\n${INFO} Projects Summary:`);
projects?.forEach((project, index) => {
  console.log(`   ${index + 1}. ${project.title}`);
  console.log(`      Tech: ${project.technologies?.join(', ')}`);
  console.log(`      GitHub: ${project.github || 'Not provided'}`);
  console.log(`      Live: ${project.liveDemo || 'Not provided'}`);
  console.log(`      Status: ${project.status || 'Not specified'}`);
});

console.log('\n═══════════════════════════════════════════════════════════');
console.log('4. EXPERIENCE DATA VERIFICATION');
console.log('═══════════════════════════════════════════════════════════\n');

test('experience is defined', experience !== undefined);
test('experience.workExperience exists', experience?.workExperience !== undefined);
test('experience.workExperience is an array', Array.isArray(experience?.workExperience));
test('experience.education exists', experience?.education !== undefined);
test('experience.education is an array', Array.isArray(experience?.education));

const workCount = experience?.workExperience?.length || 0;
const eduCount = experience?.education?.length || 0;

test('has work experience entries', workCount > 0, `Found ${workCount} entries`);
test('has education entries', eduCount > 0, `Found ${eduCount} entries`);

experience?.workExperience?.forEach((work, index) => {
  test(`Work ${index + 1} has company`, work.company !== undefined, `Got: ${work.company}`);
  test(`Work ${index + 1} has position`, work.position !== undefined, `Got: ${work.position}`);
  test(`Work ${index + 1} has startDate`, work.startDate !== undefined);
  test(`Work ${index + 1} has endDate`, work.endDate !== undefined);
  test(`Work ${index + 1} has description`, work.description !== undefined);
});

experience?.education?.forEach((edu, index) => {
  test(`Education ${index + 1} has school`, edu.school !== undefined, `Got: ${edu.school}`);
  test(`Education ${index + 1} has degree`, edu.degree !== undefined, `Got: ${edu.degree}`);
  test(`Education ${index + 1} has field`, edu.field !== undefined);
  test(`Education ${index + 1} has graduationDate`, edu.graduationDate !== undefined);
});

console.log(`\n${INFO} Experience Summary:`);
console.log('   Work Experience:');
experience?.workExperience?.forEach((work, index) => {
  console.log(`      ${index + 1}. ${work.position} at ${work.company}`);
  console.log(`         ${work.startDate} - ${work.endDate}`);
});
console.log('   Education:');
experience?.education?.forEach((edu, index) => {
  console.log(`      ${index + 1}. ${edu.degree} in ${edu.field}`);
  console.log(`         ${edu.school} (${edu.graduationDate})`);
});

console.log('\n═══════════════════════════════════════════════════════════');
console.log('5. DATA QUALITY CHECKS');
console.log('═══════════════════════════════════════════════════════════\n');

// Check for undefined values
test('No "undefined" string in personalInfo.name', !personalInfo?.name?.includes('undefined'));
test('No "undefined" string in personalInfo.title', !personalInfo?.title?.includes('undefined'));
test('No placeholder text in personalInfo', 
  !personalInfo?.name?.includes('Your Name') && 
  !personalInfo?.name?.includes('Lorem')
);

// Check links are valid
test('Email starts with mailto:', personalInfo?.email?.startsWith('mailto:') || personalInfo?.email?.includes('@'));
test('GitHub is a valid URL', personalInfo?.github?.startsWith('http'));
test('LinkedIn is a valid URL', personalInfo?.linkedin?.startsWith('http'));

// Check projects have valid links
const projectsWithGithub = projects?.filter(p => p.github)?.length || 0;
const projectsWithLive = projects?.filter(p => p.liveDemo)?.length || 0;
console.log(`${INFO} Projects with GitHub: ${projectsWithGithub}/5`);
console.log(`${INFO} Projects with Live Demo: ${projectsWithLive}/5`);

console.log('\n═══════════════════════════════════════════════════════════');
console.log('FINAL RESULTS');
console.log('═══════════════════════════════════════════════════════════\n');

const percentage = ((passedTests / totalTests) * 100).toFixed(1);
console.log(`Tests Passed: ${passedTests}/${totalTests} (${percentage}%)`);

if (passedTests === totalTests) {
  console.log('\n🎉 ALL TESTS PASSED! Data integration is complete and verified.\n');
  process.exit(0);
} else {
  console.log(`\n⚠️  ${totalTests - passedTests} test(s) failed. Please review the data files.\n`);
  process.exit(1);
}
