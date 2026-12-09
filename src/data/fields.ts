export type FieldStatus =
  | "Current"
  | "Experience"
  | "Worked With"
  | "Learning"
  | "Open to Work";

export type FieldIconName =
  | "code"
  | "film"
  | "palette"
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
  /** Short, clear summary of your experience, current focus, or learning goal */
  description: string;
  /** Optional list of tools or technologies (only list tools/skills you have used or verified) */
  tools?: string[];
  /** Optional alias for tools (supported for convenience) */
  skills?: string[];
  /** Optional custom heading above the tools list (defaults automatically based on status) */
  toolsLabel?: string;
  /** Optional icon key mapped in FieldsSection.tsx */
  icon?: FieldIconName;
  /** Optional badge status: "Current", "Experience", "Worked With", "Learning", or "Open to Work" */
  status?: FieldStatus;
  /** Optional numeric display order (lower numbers appear first) */
  order?: number;
}

/**
 * HOW TO MANAGE FIELDS OF WORK:
 * - Add a field: Copy one object below, paste it into the array, give it a unique `id`, and update its details.
 * - Edit a field: Update `title`, `description`, `tools`, `toolsLabel`, `icon`, or `status`.
 *   (For example, you can add future Graphic Design tools to `tools` once you have experience with them.)
 * - Reorder fields: Change the `order` number (or omit `order` and reorder items in the array).
 * - Remove a field: Delete its object from the array.
 */
export const fieldsOfWork: FieldOfWork[] = [
  {
    id: "software-engineering-fullstack",
    title: "Software Engineering / Full-Stack Web Development",
    description:
      "Designing and building end-to-end web applications with responsive interfaces, RESTful APIs, authentication, dynamic data handling, and maintainable team workflows.",
    tools: [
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
      "Practical video-editing experience creating clips for influencers on Whop using CapCut, alongside hands-on experience with Adobe Premiere Pro.",
    tools: ["CapCut", "Adobe Premiere Pro"],
    icon: "film",
    status: "Experience",
    order: 2,
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Hands-on experience working with Adobe Photoshop and Adobe Illustrator for graphic design and visual asset creation.",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    icon: "palette",
    status: "Experience",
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
