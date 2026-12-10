import AboutMe from "@/components/AboutMe";
import Footer from "@/components/Footer";
import Profile from "@/components/Profile";
import Project from "@/components/Project";
import { fetchGitHubRepoStats } from "@/lib/github";

export default async function Home() {
  const repoStats = await fetchGitHubRepoStats();

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-5 py-10 md:px-10 md:py-16">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
        <aside className="w-full lg:w-[300px] lg:shrink-0 lg:sticky lg:top-12">
          <Profile />
        </aside>
        <div className="w-full flex-1 flex flex-col gap-10 min-w-0">
          <AboutMe />
          <Project repoStats={repoStats} />
          <Footer />
        </div>
      </div>
    </main>
  );
}
