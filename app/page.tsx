import AboutMe from "@/components/AboutMe";
import Footer from "@/components/Footer";
import Profile from "@/components/Profile";
import Project from "@/components/Project";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Backend Developer ? Patriot Kusuma Sejati ??",
  description:
    "I am software engineer with almost 2 years. I specialize in the backend develpment.",
  authors: { name: "Patriot Kusuma Sejati" },
  keywords: "Backend, Backend Developer, Web Developer, Hire Me, Laravel, PHP",
  creator: "Patriot Kusuma Sejati",
  publisher: "Patriot Kusuma Sejati",
  icons: {
    icon: "/img/iot.jpg",
    shortcut: "/img/iot.jpg",
    apple: "/img/iot.jpg",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/img/iot.jpg",
    },
  },
  openGraph: {
    title: "Need Backend Developer ? Patriot Kusuma Sejati?",
    description:
      "I am software engineer with almost 2 years. I specialize in the backend develpment.",
    url: "https://patriotkusuma.my.id",
    type: "website",
    images: {
      url: "https://patriotkusuma.my.id/img/iot.jpg",
      alt: "Patriot Kusuma Sejati",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: "Software Engineer",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row gap-8 justify-between md:px-12 mx-auto p-6 max-w-7xl relative z-10">
      <div className="md:basis-1/3 xl:basis-1/4 basis-full bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 h-fit hover:border-slate-700">
        <Profile />
      </div>
      <div className="md:basis-2/3 xl:basis-3/4 basis-full flex flex-col gap-8">
        <AboutMe />
        <Project />
        <Footer />
      </div>
    </main>
  );
}
