export type FieldStatus = "Current" | "Learning" | "Open to Work";

export type FieldIconName =
  | "code"
  | "film"
  | "shield"
  | "layers"
  | "terminal"
  | "globe"
  | "cpu"
  | "sparkles";

export interface FieldOfWork {
  /** Unique identifier used as the React key */
  id: string;
  /** Card heading */
  title: string;
  /** Short, clear summary of your involvement or learning goal */
  description: string;
  /** Optional list of relevant skills or tools (only list verified skills/tools) */
  skills?: string[];
  /** Optional icon key mapped in FieldsSection.tsx */
  icon?: FieldIconName;
  /** Optional badge status such as "Current", "Learning", or "Open to Work" */
  status?: FieldStatus;
  /** Optional numeric display order (lower numbers appear first) */
  order?: number;
}

/**
 * HOW TO MANAGE FIELDS OF WORK:
 * - Add a field: Copy one object below, paste it into the array, give it a unique `id`, and update its details.
 * - Edit a field: Update `title`, `description`, `skills`, `icon`, or `status`.
 * - Reorder fields: Change the `order` number (or omit `order` and reorder items in the array).
 * - Remove a field: Delete its object from the array.
 */
export const fieldsOfWork: FieldOfWork[] = [
  {
    id: "software-engineering-fullstack",
    title: "Software Engineering / Full-Stack Web Development",
    description:
      "Designing and building end-to-end web applications with responsive interfaces, RESTful APIs, authentication, dynamic data handling, and maintainable team workflows.",
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "REST APIs",
      "Tailwind CSS",
    ],
    icon: "code",
    status: "Current",
    order: 1,
  },
  {
    id: "video-editing",
    title: "Video Editing",
    description:
      "An area I plan to learn and explore alongside my software engineering work to develop creative storytelling and visual post-production capabilities.",
    icon: "film",
    status: "Learning",
    order: 2,
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "A field I plan to learn to deepen my understanding of secure application practices, threat awareness, and foundational security principles.",
    icon: "shield",
    status: "Learning",
    order: 3,
  },
];

export function getSortedFieldsOfWork(): FieldOfWork[] {
  return [...fieldsOfWork].sort((a, b) => {
    const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
    return orderA - orderB;
  });
}
