"use client";
import React, { useState } from "react";
import { Tab } from "./Tab";
import { useLanguage } from "@/providers/LanguageProvider";

export function getProjectList(tabIndex: number, lang: string) {
  const projects =
    tabIndex === 0
      ? [
          {
            name: "Web Profile Dister",
            company: "Dister part of PT Mataram Surya Visi Sinema (MSV)",
            description: lang === 'id' ? "Profil Perusahaan Web Untuk Dister" : "Web Company Profile For Dister",
            url: "https://dister.id/",
            technologies: ["HTML", "CSS", "JavaScript", "Codeigniter"],
            duration: null,
            imgPreview: [],
          },
          {
            name: "Aplikasi Siswa Dister",
            company: "PT Mataram Surya Visi Sinema (MSV)",
            description: lang === 'id' 
              ? "Desain ulang dan pengembangan aplikasi siswa untuk perusahaan dister"
              : "Redesign and development student application for dister company",
            url: "https://siswa.akademik.co.id/",
            technologies: ["HTML", "CSS", "JavaScript", "Codeigniter"],
            duration: null,
            imgPreview: [],
          },
          {
            name: "Aplikasi Guru Dister",
            company: "PT Mataram Surya Visi Sinema (MSV)",
            description: lang === 'id'
              ? "Desain ulang dan pengembangan aplikasi guru untuk perusahaan dister"
              : "Redesign and development teacher application for dister company",
            url: "https://guru.akademik.co.id/",
            technologies: ["HTML", "CSS", "JavaScript", "Codeigniter"],
            duration: null,
            imgPreview: [],
          },
          {
            name: "Company Profile For Dister Client's",
            company: "PT Mataram Surya Visi Sinema (MSV)",
            description: lang === 'id'
              ? "Desain dan pengembangan template profil perusahaan web untuk klien dister"
              : "Design and development web company profile template for dister client's",
            url: "https://capable-blini-df2fdf.netlify.app/",
            technologies: ["HTML", "CSS", "JavaScript", "Codeigniter"],
            duration: null,
            imgPreview: [],
          },
          {
            name: "Web Profile Harmony Laundry",
            company: "Harmony Laundry",
            description: lang === 'id' 
              ? "Desain dan pengembangan profil perusahaan web untuk Harmony Laundry"
              : "Design and development web company profile for Harmony Laundry",
            url: "https://harmonylaundrys.com",
            technologies: ["next.js", "TailwindCSS"],
            duration: null,
            imgPreview: [],
          },
          {
            name: "Admin Dashboard Harmony Laundry",
            company: "Harmony Laundry",
            description: lang === 'id'
              ? "Pengembangan Dashboard Admin Untuk Menerima Dan Menyimpan Pesanan Di Harmony Laundry"
              : "Development Admin Dashboard For Receive And Store Order In Harmony Laundry",
            url: "https://admin.harmonylaundrys.com",
            technologies: ["Laravel", "Bootstrap", "Intertia.Js"],
            duration: null,
            imgPreview: [],
          },
          {
            name: "Pos System Harmony Laundry",
            company: "Harmony Laundry",
            description: lang === 'id'
              ? "Pengembangan Aplikasi Pos untuk menerima pesanan laundry kiloan yang terintegrasi dengan data admin di Harmony Laundry"
              : "Development Pos Application to take and order of kilo's laundry that integrated with admin data in Harmony Laundry",
            url: "https://admin.harmonylaundrys.com",
            technologies: ["next.js", "TailwindCSS", "Laravel"],
            duration: null,
            imgPreview: [],
          },
          {
            name: "Efishy - Smart Fish Feeder",
            company: "Self Project",
            description: lang === 'id'
              ? "Pemberi pakan ikan pintar dan pemantauan pintar untuk kolam ikan yang terintegrasi dengan IoT dan notifikasi telegram"
              : "Smart fish feeder and smart monitoring for fish pool that integrated with internet of thing (IOT) and telegram notification",
            url: "https://admin.harmonylaundrys.com",
            technologies: ["Laravel", "TailwindCSS", "Inertia.js"],
            duration: null,
            imgPreview: [],
          },
          {
            name: "Online Ticket Booking for Mountain Climbing - Web App",
            company: "Gearberg",
            description: lang === 'id' ? "Pemesanan tiket online untuk pendakian gunung" : "Online ticket booking for mountain climbing",
            url: "https://gearberg.com",
            technologies: ["Laravel", "Bootstrap", "LiveWire"],
            duration: null,
            imgPreview: [],
          },
        ]
      : [
          {
            name: "Staff IT",
            company: "PT Mataram Surya Visi Sinema (MSV)",
            description: "",
            url: "https://dister.id/",
            technologies: null,
            duration: lang === 'id' ? "Desember 2023 - Februari 2024" : "December 2023 - February 2024",
            imgPreview: [],
          },
          {
            name: "Internship",
            company: "PT Surya Visi Sinema (MSV)",
            description: "",
            url: "https://dister.id/",
            technologies: null,
            duration: lang === 'id' ? "Agustus 2023 - November 2023" : "August 2023 - November 2023",
            imgPreview: [],
          },
          {
            name: "Freelance",
            company: "Selft Employee",
            description: "",
            url: "",
            technologies: null,
            duration: "2022 - 2023",
            imgPreview: [],
          },
        ];

  return projects;
}

function Project() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const projectList = getProjectList(activeIndex, lang);

  const handleClick = (tabLabel: string) => {
    const idx = t.projects.tabs.indexOf(tabLabel);
    if (idx !== -1) setActiveIndex(idx);
  };

  return (
    <div className="flex flex-col gap-y-6 w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-xl">
      <div className="w-full flex justify-between items-center mb-2">
        <Tab tab={t.projects.tabs} isActive={t.projects.tabs[activeIndex]} handleClick={handleClick} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-5">
        {projectList != null &&
          projectList.map((project, index) => (
            <div
              key={index}
              className="group p-5 bg-slate-800/30 border border-slate-700/50 rounded-xl hover:bg-slate-800/50 hover:border-indigo-500/50 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex flex-row justify-between items-start mb-3 gap-4">
                <h3 className="text-white font-bold text-base leading-tight group-hover:text-indigo-400 transition-colors">
                  {project.name}
                </h3>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      className="flex-shrink-0 px-3 py-1 bg-slate-700/50 text-slate-300 hover:bg-indigo-500 hover:text-white rounded-full text-xs font-medium transition-colors border border-slate-600/50"
                    >
                      {t.projects.view}
                    </a>
                  )}
              </div>
              
              <div className="flex flex-col gap-2 flex-grow">
                {project.company && (
                    <div className="text-sm font-medium text-slate-400">{project.company}</div>
                )}
                {project.description && (
                  <div className="text-[14px] text-slate-300 leading-snug">{project.description}</div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-700/50">
                {project.duration && (
                  <div className="text-xs text-slate-500 mb-3 flex items-center gap-1.5 font-mono">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {project.duration}
                  </div>
                )}
                
                {project.technologies && (
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 text-[10px] font-mono font-medium rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Project;
