# Hammad Ali — Personal Portfolio

A responsive, production-ready personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react`
- **Animations:** `framer-motion` (configured with `reducedMotion="user"`)

## Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

   > Note on Windows PowerShell: if script execution is restricted, run `npm.cmd install`.

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Lint and create a production build**

   ```bash
   npm run lint
   npm run build
   npm run start
   ```

## Managing Portfolio Content

All structured content lives under `src/data/` so you can update entries without modifying layout components:

- **`src/data/profile.ts`** — Name, location, phone, email, social URLs, hero intro, and about summary.
- **`src/data/fields.ts`** — Data-driven **Fields of Work** section. Each entry supports `id`, `title`, `description`, optional `tools`, optional `toolsLabel`, optional `icon`, optional `status` (`"Current"`, `"Experience"`, `"Worked With"`, `"Learning"`, `"Open to Work"`), and optional `order`.
- **`src/data/skills.ts`** — Grouped technical skills (`Languages`, `Frontend`, `Backend and Databases`, `Tools`).
- **`src/data/experience.ts`** — Internship entries and bullet points.
- **`src/data/projects.ts`** — Project cards. Supports optional `liveUrl`, `repoUrl`, `imageUrl`, `imageAlt`, `featured`, and `badge`.
- **`src/data/education.ts`** — Degree and training entries.

## Initializing Git & Deploying to Vercel

1. **Initialize Git locally and commit your files**

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio setup"
   ```

2. **Push to your Git hosting provider (GitHub, GitLab, or Bitbucket)**

   ```bash
   git branch -M main
   git remote add origin <YOUR_REPOSITORY_URL>
   git push -u origin main
   ```

3. **Deploy on Vercel**

   - Sign in to [vercel.com](https://vercel.com) and click **Add New → Project**.
   - Import your repository.
   - Vercel automatically detects Next.js (`next build`). No environment variables or external API keys are required.
   - Click **Deploy**.
