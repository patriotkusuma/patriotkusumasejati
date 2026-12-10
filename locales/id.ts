import type { Dictionary } from "./en";

export const id: Dictionary = {
  profile: {
    role: "Software Engineer",
    focus: "Backend & Systems",
    location: "Bantul, Yogyakarta",
    availability: "Terbuka untuk proyek",
    contactCmd: "Chat via WhatsApp",
  },
  about: {
    title: "Tentang",
    content:
      "Saya software engineer yang berbasis di Yogyakarta dengan pengalaman sekitar empat tahun membangun layanan backend, aplikasi web, dan tools desktop native. Belakangan ini banyak mengerjakan aplikasi desktop ringan dengan Rust dan Tauri, selain tetap mengembangkan sistem web produksi menggunakan Laravel, TypeScript, dan Next.js.",
    stackTitle: "Teknologi Utama",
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
    tabs: ["Proyek", "Pengalaman"],
    filters: [
      { key: "all", label: "Semua" },
      { key: "systems", label: "Desktop & Systems" },
      { key: "web", label: "Web" },
    ],
    view: "Buka",
    source: "GitHub",
    updated: "Diperbarui",
    company: "Konteks",
    desc: "Deskripsi",
    tech: "Teknologi",
    duration: "Periode",
  },
  education: {
    title: "Pendidikan",
  },
  footer: {
    inspired: "Terinspirasi dari",
  },
  theme: {
    toLight: "Ganti ke mode terang",
    toDark: "Ganti ke mode gelap",
  },
};
