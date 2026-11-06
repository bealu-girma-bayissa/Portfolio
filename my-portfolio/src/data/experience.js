/**
 * Experience timeline with work history and education
 * @type {{
 *   workExperience: Array<{
 *     id: string,
 *     company: string,
 *     position: string,
 *     startDate: string,
 *     endDate: string,
 *     description: string,
 *     achievements?: string[],
 *   }>,
 *   education: Array<{
 *     id: string,
 *     school: string,
 *     degree: string,
 *     field: string,
 *     graduationDate: string,
 *     highlights?: string[],
 *   }>
 * }}
 */
export const experience = {
  workExperience: [
    {
      id: "work-001",
      company: "Tech Solutions Inc",
      position: "Senior Full Stack Developer",
      startDate: "2022-06-01",
      endDate: "Present",
      description: "Led development of scalable web applications using React and Node.js. Architected microservices and managed deployment pipelines using Docker and Kubernetes. Mentored junior developers and conducted code reviews to maintain code quality standards.",
      achievements: [
        "Reduced application load time by 40% through performance optimization",
        "Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes",
        "Mentored 3 junior developers, resulting in improved code quality and team productivity",
      ],
    },
    {
      id: "work-002",
      company: "Creative Digital Agency",
      position: "Full Stack Developer",
      startDate: "2020-03-15",
      endDate: "2022-05-31",
      description: "Developed responsive web applications for diverse clients. Built RESTful APIs and interactive frontend interfaces. Collaborated with designers and product managers to deliver high-quality digital experiences.",
      achievements: [
        "Delivered 15+ successful projects on time and within budget",
        "Implemented automated testing suite improving code reliability by 35%",
        "Optimized database queries reducing API response times by 50%",
      ],
    },
    {
      id: "work-003",
      company: "StartUp Ventures",
      position: "Junior Web Developer",
      startDate: "2019-01-10",
      endDate: "2020-02-28",
      description: "Contributed to building the MVP for a mobile app platform. Developed frontend components and fixed bugs in production code. Participated in daily standups and sprint planning.",
    },
  ],
  education: [
    {
      id: "edu-001",
      school: "Haramaya University",
      degree: "Bachelor of Science",
      field: "Software Engineering (5th Year)",
      graduationDate: "Expected 2027",
      highlights: [
        "GPA: 3.4/4.0",
        "Dean's List all semesters",
      ],
    },
    {
      id: "edu-002",
      school: "Online Coding Academy",
      degree: "Certificate",
      field: "Full Stack Web Development",
      graduationDate: "2018-12-20",
      highlights: [
        "Completed 200+ coding challenges",
      ],
    },
  ],
};
