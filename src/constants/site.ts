export const siteConfig = {
  name: "TaskFlow",
  tagline: "Personal task management",
  description:
    "TaskFlow is a simple, focused place to plan your day and keep track of what you need to get done.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
} as const;
