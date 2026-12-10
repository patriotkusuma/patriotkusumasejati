"use client";
import React, { useState } from "react";
import { Tab } from "./Tab";
import { useLanguage } from "@/providers/LanguageProvider";
import type { RepoStatsMap } from "@/lib/github";

type Category = "systems" | "web";

type PortfolioItem = {
  name: string;
  company: string;
  description: string;
  url: string;
  repoUrl?: string;
  repoKey?: string;
  category?: Category;
  technologies: string[] | null;
  duration: string | null;
};

export function getProjectList(tabIndex: number, lang: string): PortfolioItem[] {
  if (tabIndex === 0) {
    return [
      {
        name: "zapirust",
        company: "Open Source · 2026",
        repoKey: "zapirust",
        category: "systems",
        description:
          lang === "id"
            ? "Klien desktop WhatsApp native yang ringan dengan dukungan multi-akun, dibangun tanpa Electron menggunakan Rust, Tauri v2, SQLite, dan whatsapp-rust."
            : "Lightweight native WhatsApp desktop client with multi-account support, built without Electron using Rust, Tauri v2, SQLite, and whatsapp-rust.",
        url: "https://github.com/patriotkusuma/zapirust",
        technologies: ["Rust", "Tauri v2", "SQLite", "TypeScript"],
        duration: null,
      },
      {
        name: "Bima",
        company: "Open Source · 2026",
        repoKey: "bima",
        category: "systems",
        description:
          lang === "id"
            ? "Shell gaming Android ringan untuk Linux, LXC performance optimizer, dan multitouch keymapper level kernel (evdev/uinput) di atas Waydroid."
            : "Lightweight Linux Android gaming shell, LXC performance optimizer, and kernel-level multitouch keymapper (evdev/uinput) on top of Waydroid.",
        url: "https://github.com/patriotkusuma/Bima",
        technologies: ["Rust", "Tauri v2", "React", "Waydroid"],
        duration: null,
      },
      {
        name: "Harmony Laundry POS",
        company: "Harmony Laundry · 2026",
        repoKey: "harmony-tauri",
        category: "systems",
        description:
          lang === "id"
            ? "Aplikasi POS desktop untuk manajemen operasional laundry, pelacakan pesanan, integrasi stok RFID, dan laporan operasional real-time."
            : "Desktop POS application for laundry operations, order tracking, RFID inventory integration, and real-time operational reporting.",
        url: "https://github.com/patriotkusuma/harmony-tauri",
        technologies: ["Tauri", "React", "TypeScript"],
        duration: null,
      },
      {
        name: "Harmony Laundry Web",
        company: "Harmony Laundry · 2024 – 2026",
        repoKey: "harmonylaundry",
        category: "web",
        description:
          lang === "id"
            ? "Website resmi Harmony Laundry Yogyakarta dengan pemesanan online, layanan antar-jemput gratis hingga 5 km, sistem blog, dan optimasi SEO."
            : "Official website for Harmony Laundry Yogyakarta featuring online booking, free delivery within 5km, an integrated blog, and SEO optimization.",
        url: "https://harmonylaundrys.com",
        repoUrl: "https://github.com/patriotkusuma/harmonylaundry",
        technologies: ["Next.js", "Tailwind CSS"],
        duration: null,
      },
      {
        name: "Harmony Admin & Kasir",
        company: "Harmony Laundry · 2024 – 2025",
        repoKey: "harmony-kasir",
        category: "web",
        description:
          lang === "id"
            ? "Dashboard admin dan sistem kasir untuk mengelola pesanan laundry kiloan, data pelanggan, serta sinkronisasi transaksi harian."
            : "Admin dashboard and cashier system to manage kilo-based laundry orders, customer records, and daily transaction sync.",
        url: "https://github.com/patriotkusuma/harmony-kasir",
        technologies: ["Laravel", "Inertia.js", "React"],
        duration: null,
      },
      {
        name: "Efishy — Smart Fish Feeder",
        company: "Personal Project · IoT",
        repoKey: "efishy",
        category: "systems",
        description:
          lang === "id"
            ? "Sistem pemberi pakan ikan otomatis dan pemantauan kolam berbasis IoT yang terintegrasi dengan notifikasi Telegram."
            : "Automated fish feeder and pond monitoring system integrated with IoT sensors and Telegram notifications.",
        url: "https://github.com/patriotkusuma/efishy",
        technologies: ["Laravel", "Inertia.js", "Tailwind CSS", "IoT"],
        duration: null,
      },
      {
        name: "Dister Academic & Web Suite",
        company: "PT Mataram Surya Visi Sinema (MSV)",
        category: "web",
        description:
          lang === "id"
            ? "Pengembangan web profil perusahaan Dister serta redesain aplikasi portal siswa dan guru untuk ekosistem akademik."
            : "Company profile for Dister alongside the redesign and development of student and teacher academic portal applications.",
        url: "https://dister.id/",
        technologies: ["CodeIgniter", "JavaScript", "HTML/CSS"],
        duration: null,
      },
      {
        name: "Gearberg",
        company: "Gearberg",
        category: "web",
        description:
          lang === "id"
            ? "Aplikasi web pemesanan tiket online untuk pendakian gunung beserta manajemen jadwal pendaki."
            : "Online ticket booking web application for mountain climbing trips and hiker schedule management.",
        url: "https://gearberg.com",
        technologies: ["Laravel", "Livewire", "Bootstrap"],
        duration: null,
      },
      {
        name: "Jutra",
        company: "Personal Project",
        repoKey: "jutra",
        category: "web",
        description:
          lang === "id"
            ? "Aplikasi jurnal trading berbasis web untuk mencatat transaksi dan mengevaluasi performa."
            : "Web-based trading journal application for logging trades and reviewing performance.",
        url: "https://github.com/patriotkusuma/jutra",
        technologies: ["JavaScript", "HTML/CSS"],
        duration: null,
      },
    ];
  }

  return [
    {
      name: "Software Engineer (Freelance & Independent)",
      company: "Harmony Laundry & Open Source",
      description:
        lang === "id"
          ? "Membangun ekosistem web dan POS desktop untuk Harmony Laundry, serta mengembangkan tool desktop berbasis Rust & Tauri."
          : "Building the web and desktop POS ecosystem for Harmony Laundry alongside open-source desktop tools in Rust and Tauri.",
      url: "https://github.com/patriotkusuma",
      technologies: ["Rust", "Tauri", "Next.js", "Laravel"],
      duration: lang === "id" ? "2022 – Sekarang" : "2022 – Present",
    },
    {
      name: "Staff IT",
      company: "PT Mataram Surya Visi Sinema (MSV)",
      description:
        lang === "id"
          ? "Mengembangkan dan memelihara aplikasi akademik siswa dan guru serta website profil Dister."
          : "Developed and maintained student/teacher academic web applications and the Dister company profile.",
      url: "https://dister.id/",
      technologies: ["CodeIgniter", "JavaScript", "MySQL"],
      duration: lang === "id" ? "Desember 2023 – Februari 2024" : "December 2023 – February 2024",
    },
    {
      name: "IT Internship",
      company: "PT Mataram Surya Visi Sinema (MSV)",
      description:
        lang === "id"
          ? "Membantu redesain antarmuka dan implementasi fitur pada platform akademik Dister."
          : "Assisted with UI redesign and feature implementation across the Dister academic platform.",
      url: "https://dister.id/",
      technologies: ["CodeIgniter", "HTML/CSS", "JavaScript"],
      duration: lang === "id" ? "Agustus 2023 – November 2023" : "August 2023 – November 2023",
    },
  ];
}

function Project({ repoStats = {} }: { repoStats?: RepoStatsMap }) {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [filter, setFilter] = useState<"all" | Category>("all");

  const rawList = getProjectList(activeIndex, lang);
  const projectList =
    activeIndex === 0 && filter !== "all"
      ? rawList.filter((item) => item.category === filter)
      : rawList;

  const handleClick = (tabLabel: string) => {
    const idx = t.projects.tabs.indexOf(tabLabel);
    if (idx !== -1) setActiveIndex(idx);
  };

  return (
    <section className="flex flex-col gap-5 w-full">
      <Tab
        tab={t.projects.tabs}
        isActive={t.projects.tabs[activeIndex]}
        handleClick={handleClick}
      />

      {activeIndex === 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {t.projects.filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                type="button"
                key={f.key}
                onClick={() => setFilter(f.key as "all" | Category)}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-colors border ${
                  active
                    ? "bg-stone-900 text-[#fffdf8] border-stone-900 dark:bg-zinc-800 dark:text-zinc-100 dark:border-zinc-700"
                    : "bg-[#fffdf8] text-stone-600 border-stone-300 hover:text-stone-900 hover:border-stone-400 dark:bg-transparent dark:text-zinc-500 dark:border-zinc-800/80 dark:hover:text-zinc-300"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      )}

      <div
        className={
          activeIndex === 0
            ? "grid grid-cols-1 md:grid-cols-2 gap-4"
            : "flex flex-col gap-4"
        }
      >
        {projectList.map((project, index) => {
          const stat = project.repoKey ? repoStats[project.repoKey] : undefined;
          return (
            <article
              key={`${project.name}-${index}`}
              className="group p-5 bg-[#fffdf8] dark:bg-[#141519] border border-stone-300 dark:border-zinc-800/80 shadow-[3px_3px_0px_#e4dfd3] hover:shadow-[4px_4px_0px_#c84b31] hover:border-[#c84b31]/60 dark:shadow-none dark:hover:shadow-none dark:hover:border-zinc-700 rounded-xl transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-stone-950 dark:text-zinc-100 font-semibold dark:font-medium text-[15px] leading-snug group-hover:text-[#c84b31] dark:group-hover:text-zinc-100 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs font-mono text-stone-500 dark:text-zinc-500 mt-0.5">
                      {project.company}
                      {stat?.pushedAt ? ` · ${t.projects.updated} ${stat.pushedAt}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-stone-800 hover:text-white hover:bg-[#c84b31] hover:border-[#c84b31] px-2.5 py-1 rounded-md bg-[#f4f0e6] border border-stone-300 dark:text-zinc-300 dark:hover:text-white dark:bg-[#0e0f12] dark:border-zinc-800 dark:hover:border-zinc-600 dark:hover:bg-[#0e0f12] transition-colors"
                      >
                        {t.projects.view} ↗
                      </a>
                    )}
                  </div>
                </div>

                {project.description && (
                  <p className="text-sm text-stone-700 dark:text-zinc-400 leading-relaxed mt-1">
                    {project.description}
                  </p>
                )}
              </div>

              {(project.duration || project.technologies) && (
                <div className="pt-3 border-t border-stone-200 dark:border-zinc-800/70 flex flex-wrap items-center justify-between gap-2">
                  {project.technologies && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 text-[11px] font-mono rounded bg-[#f4f0e6] text-stone-700 border border-stone-300/80 dark:bg-[#0e0f12] dark:text-zinc-400 dark:border-zinc-800/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {project.duration && (
                    <span className="text-xs font-mono text-stone-500 dark:text-zinc-500">
                      {project.duration}
                    </span>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-stone-600 hover:text-[#c84b31] dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                    >
                      {t.projects.source} ↗
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Project;
