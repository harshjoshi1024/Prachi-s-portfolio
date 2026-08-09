import { portfolioDomains } from "../data/portfolio";
import { PortfolioOverview } from "./portfolio/PortfolioOverview";
import { PortfolioNav } from "./portfolio/PortfolioNav";
import { CategorySection } from "./portfolio/CategorySection";

export function Portfolio() {
  return (
    <section id="portfolio">
      <div className="px-6 pb-8 pt-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <PortfolioOverview domains={portfolioDomains} />
        </div>
      </div>

      <PortfolioNav domains={portfolioDomains} />

      {portfolioDomains.map((domain, i) => (
        <CategorySection key={domain.id} domain={domain} index={i} />
      ))}
    </section>
  );
}
