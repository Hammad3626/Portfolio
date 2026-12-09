export interface Project {
  /** Unique identifier used as the React key */
  id: string;
  /** Project name */
  title: string;
  /** Concise description based on verified project details */
  description: string;
  /** Short category/context labels (only factual tags supported by your background) */
  tags?: string[];
  /** Set true to give the project greater visual prominence in the grid */
  featured?: boolean;
  /** Optional badge shown on featured or highlighted projects (e.g., "Final Year Project") */
  badge?: string;
  /** Optional live deployment URL — button appears automatically once provided */
  liveUrl?: string;
  /** Optional GitHub repository URL — button appears automatically once provided */
  repoUrl?: string;
  /** Optional local path (in /public) or remote image URL for a project screenshot */
  imageUrl?: string;
  /** Alt text for the project screenshot if imageUrl is set */
  imageAlt?: string;
}

/**
 * HOW TO UPDATE PROJECTS LATER:
 * - Add links: Fill in `liveUrl` and/or `repoUrl` on any project to display working action links.
 * - Add screenshots: Place an image inside `public/projects/` (e.g. `public/projects/shehar-bazar.png`),
 *   then set `imageUrl: "/projects/shehar-bazar.png"` and `imageAlt: "Shehar Bazar screenshot"`.
 * - Expand descriptions: Edit the `description` string directly.
 */
export const projects: Project[] = [
  {
    id: "shehar-bazar",
    title: "Shehar Bazar",
    badge: "Final-Year Project (FYP)",
    description:
      "Local marketplace for vendors and service providers, developed as a final-year project using the MERN stack.",
    tags: ["MERN Stack", "Final-Year Project"],
    featured: true,
    liveUrl: "https://sheharbazar.shop/",
    imageUrl: "./projects/shehar-bazar 1.png",
    imageAlt: "Shehar Bazar Screenshot"
  },
  {
    id: "school-management-system",
    title: "School Management System",
    description: "Full-stack school management application built with the MERN stack.",
    tags: ["MERN Stack"],
  },
  {
    id: "custom-billing-system",
    title: "Custom Billing System",
    description: "Custom billing software solution built for a Spanish client.",
    tags: ["Client Project"],
  },
  {
    id: "movies-web-app",
    title: "Movies Web App",
    description: "Web application project focused on browsing and viewing movie information.",
    tags: ["Web Application"],
  },
  {
    id: "game-information-website",
    title: "Game Information Website",
    description: "Web project dedicated to presenting structured game information.",
    tags: ["Website"],
  },
];
