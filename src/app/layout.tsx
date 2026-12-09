import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { MotionProvider } from "@/components/MotionPrimitives";
import { profile } from "@/data/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role} | ${profile.headline}`,
  description:
    "Personal portfolio of Hammad Ali, a Software Engineer based in Sargodha, Pakistan with hands-on MERN stack, REST API, and full-stack web development experience.",
  keywords: [
    "Hammad Ali",
    "Software Engineer",
    "Full-Stack Web Developer",
    "MERN Stack",
    "React.js",
    "Node.js",
    "Sargodha",
    "Pakistan",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description:
      "Software Engineer based in Sargodha, Pakistan. MERN stack development, REST APIs, responsive interfaces, internships, and featured projects.",
    type: "website",
    locale: "en_US",
    siteName: `${profile.name} Portfolio`,
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — ${profile.role}`,
    description:
      "Software Engineer based in Sargodha, Pakistan with hands-on MERN stack and full-stack web application experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#060a14] text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Layered ambient background lights & subtle grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]" />
          <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blue-600/15 blur-[130px]" />
          <div className="absolute -right-32 top-24 h-[30rem] w-[30rem] rounded-full bg-violet-600/12 blur-[130px]" />
          <div className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-teal-500/10 blur-[130px]" />
        </div>

        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
