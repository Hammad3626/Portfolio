export interface SocialLink {
  label: string;
  href: string;
  displayValue: string;
  platform: "email" | "phone" | "github" | "linkedin";
}

export const profile = {
  name: "Hammad Ali",
  initials: "HA",
  role: "Software Engineer",
  headline: "Full-Stack Web Developer",
  location: "Sargodha, Pakistan",
  phone: "+92 308-4397946",
  phoneHref: "tel:+923084397946",
  email: "hammadali10175@gmail.com",
  emailHref: "mailto:hammadali10175@gmail.com",
  github: "https://github.com/Hammad3626",
  linkedin: "https://linkedin.com/in/hammad-ali-9850a7254",
  heroIntro:
    "Software engineer with hands-on MERN stack experience and real client and team project work. Focused on full-stack web application development, REST APIs, responsive interfaces, and maintainable code.",
  aboutParagraphs: [
    "I am a Software Engineer based in Sargodha, Pakistan, holding a Bachelor’s degree in Software Engineering from Superior University (2022–2026) and formal full-stack training from Arfa Kareem IT Training Institute (AKTI).",
    "Through internships at Spark Solutions in Sargodha and UDEV Software House in Lahore—alongside real client and team projects—I have worked across full-stack web application development using the MERN stack, RESTful API design, authentication, dynamic data handling, and responsive UI engineering.",
    "I value clean, scalable, and maintainable code, clear communication, and collaborative Git-based workflows that help teams ship reliable software.",
  ],
  highlights: [
    { label: "Focus", value: "MERN Stack & Full-Stack Web" },
    { label: "Education", value: "BS Software Engineering (2022–2026)" },
    { label: "Location", value: "Sargodha, Pakistan" },
  ],
  contactLinks: [
    {
      label: "Email",
      href: "mailto:hammadali10175@gmail.com",
      displayValue: "hammadali10175@gmail.com",
      platform: "email",
    },
    {
      label: "Phone",
      href: "tel:+923084397946",
      displayValue: "+92 308-4397946",
      platform: "phone",
    },
    {
      label: "GitHub",
      href: "https://github.com/Hammad3626",
      displayValue: "github.com/Hammad3626",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/hammad-ali-9850a7254",
      displayValue: "linkedin.com/in/hammad-ali-9850a7254",
      platform: "linkedin",
    },
  ] satisfies SocialLink[],
} as const;
