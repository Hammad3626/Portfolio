export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  periodOrStatus: string;
  detailLabel?: string;
  description?: string;
}

export const educationItems: EducationItem[] = [
  {
    id: "superior-university",
    title: "Bachelor’s in Software Engineering",
    institution: "Superior University",
    periodOrStatus: "2022–2026",
    detailLabel: "Final CGPA: 3.2",
  },
  {
    id: "akti-fullstack",
    title: "Full Stack JavaScript Course",
    institution: "Arfa Kareem IT Training Institute (AKTI)",
    periodOrStatus: "Completed",
    description:
      "Covered hands-on full-stack JavaScript training, practical MERN exercises, problem-solving, and modern web-development practices.",
  },
];
