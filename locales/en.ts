export const en = {
  profile: {
    role: "Software Engineer",
    focus: "Backend & Systems",
    location: "Bantul, Yogyakarta",
    availability: "Available for projects",
    contactCmd: "Message on WhatsApp",
  },
  about: {
    title: "About",
    content:
      "I am a software engineer based in Yogyakarta with around four years of hands-on experience building backend services, web platforms, and native desktop tools. Lately I spend most of my time working with Rust and Tauri for lightweight desktop software alongside Laravel, TypeScript, and Next.js for production web applications.",
    stackTitle: "Core Stack",
    stacks: [
      {
        label: "Systems & Desktop",
        items: ["Rust", "Tauri v2", "SQLite", "Linux (evdev/uinput)"],
      },
      {
        label: "Backend & Data",
        items: ["Laravel", "Node.js", "REST API", "MySQL"],
      },
      {
        label: "Web & UI",
        items: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
      },
    ],
  },
  projects: {
    tabs: ["Projects", "Experience"],
    filters: [
      { key: "all", label: "All" },
      { key: "systems", label: "Desktop & Systems" },
      { key: "web", label: "Web" },
    ],
    view: "Open",
    source: "GitHub",
    updated: "Updated",
    company: "Context",
    desc: "Description",
    tech: "Stack",
    duration: "Period",
  },
  education: {
    title: "Education",
  },
  footer: {
    inspired: "Inspired by",
  },
  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
};

export type Dictionary = typeof en;
