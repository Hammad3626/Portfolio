export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  status: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "spark-solutions",
    role: "Full Stack Developer Intern",
    company: "Spark Solutions",
    location: "Sargodha",
    status: "Completed",
    highlights: [
      "Developed real-world web applications in a team environment.",
      "Built RESTful APIs and integrated frontend applications with backend services.",
      "Wrote scalable and maintainable code.",
    ],
  },
  {
    id: "udev-software-house",
    role: "MERN Stack Intern",
    company: "UDEV Software House",
    location: "Lahore",
    status: "Completed",
    highlights: [
      "Built full-stack applications using the MERN stack.",
      "Implemented authentication and dynamic data handling.",
      "Worked with Git in collaborative workflows.",
    ],
  },
];
