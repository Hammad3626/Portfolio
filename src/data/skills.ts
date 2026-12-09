export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    skills: ["HTML5", "CSS3", "JavaScript", "PHP", "Python", "Java", "C++"],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: ["Bootstrap", "Tailwind CSS", "React.js", "Responsive Design"],
  },
  {
    id: "backend-databases",
    title: "Backend and Databases",
    skills: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
];
