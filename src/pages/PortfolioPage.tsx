import PortfolioHero from "../features/portfolio/components/PortfolioHero";
import "../features/portfolio/portfolio-page.css";
import PortfolioGrid from "../features/portfolio/components/PortfolioGrid";
import PortfolioResults from "../features/portfolio/components/PortfolioResults";
import ProcessAfterLaunch from "../features/process/components/ProcessAfterLaunch";
import CtaBanner from "../components/shared/CtaBanner";
import "../features/process/process-page.css";

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <PortfolioGrid />
      <PortfolioResults />
      <ProcessAfterLaunch />
      <CtaBanner sectionHeaderStyle />
    </>
  );
}
