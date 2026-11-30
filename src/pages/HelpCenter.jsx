import MainLayout from "../layouts/MainLayout";
import HelpHero from "../Component/Help/HelpHero/HelpHero";
import HelpSearch from "../Component/Help/HelpHero/SearchBar/SearchBar";
import HeroStats from "../Component/Help/HelpHero/HeroStats/HeroStats";
import PopularTopics from "../Component/Help/PopularTopics/PopularTopics";
import FAQ from "../Component/Help/FAQ/FAQ";
import HelpCTA from "../Component/Help/HelpCTA/HelpCTA";

function HelpCenter() {
  return (
    <>
      <MainLayout>
        <HelpHero />
        <HelpSearch />
        <HeroStats />
        <PopularTopics />
        <FAQ />
        <HelpCTA />
      </MainLayout>
    </>
  )
}
export default HelpCenter;