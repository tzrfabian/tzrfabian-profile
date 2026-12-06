import Intro1 from "../components/Intro1";
import Intro2 from "../components/Intro2";
import ProjectsSection from "../components/ProjectsSection";

export const metadata = {
  title: "Home | Fabian Tenzara",
  description: "Fabian Tenzara's portfolio - Here you can find information about my background, experience, and projects.",
};

export default function Home() {
  return (
    <div className="w-full overflow-x-hidden">
      <Intro1 />
      <Intro2 />
      <ProjectsSection />
    </div>
  );
}
