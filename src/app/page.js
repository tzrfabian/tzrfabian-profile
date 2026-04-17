import Intro1 from "../components/Intro1";
import ContactList from "../components/ContactList";
import Intro2 from "../components/Intro2";
import ProfileHero from "../components/ProfileHero";
import { WorkExperienceCard } from "../components/ExpSection";
import { EducationCard } from "../components/EduSection";
import { HobbiesList } from "@/components/InterestList";

export const metadata = {
  title: "Home | Fabian Tenzara",
  description: "Fabian Tenzara's portfolio - Here you can find information about my background, experience, and projects.",
};

export default function Home() {
  return (
    <div className="relative overflow-x-hidden w-full">
      <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-6 lg:pt-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-6 md:items-stretch">
          <ProfileHero />
          <Intro1 />
          <Intro2 />
          <ContactList />
          <WorkExperienceCard />
          <EducationCard />
          <HobbiesList />
        </div>
      </div>
    </div>
  );
}
