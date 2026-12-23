import { TopHeader } from "../components/TopHeader";
import { ProfileHero } from "../components/profile";
import { QuickModeCards } from "../components/QuickModeCards";
import { RecentMatchesCard } from "../components/RecentMatchesCard";
import { Trasition } from "../transition";

const HomePage = () => {
  return (
    <div className="relative min-h-screen w-full bg-[var(--background)] text-[var(--foreground)] pb-8">
      <TopHeader />
      <ProfileHero />
      <div className="mx-auto flex w-full max-w-[2100px] flex-col gap-5 px-4 pt-12 pb-4 md:px-12 xl:flex-row xl:items-stretch">
        <QuickModeCards />
        <div className="min-w-0 flex-1">
          <RecentMatchesCard />
        </div>
      </div>
    </div>
  );
};

export default Trasition(HomePage);
