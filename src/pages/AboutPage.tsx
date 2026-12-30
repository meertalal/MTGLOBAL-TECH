import AboutHero from "../features/about/components/AboutHero";
import AboutStory from "../features/about/components/AboutStory";
import MissionVisionValues from "../features/about/components/MissionVisionValues";
import GlobalPresence from "../features/about/components/GlobalPresence";
import AboutBeyondCode from "../features/about/components/AboutBeyondCode";
import CtaBanner from "../components/shared/CtaBanner";
import "../features/home/styles/home-theme.css";
import "../features/about/styles/about-page-theme.css";

export default function AboutPage() {
  return (
    <div className="about-page-theme">
      <AboutHero />
      <AboutStory />
      <MissionVisionValues />
      <GlobalPresence />
      <AboutBeyondCode />
      <CtaBanner sectionHeaderStyle />
    </div>
  );
}
