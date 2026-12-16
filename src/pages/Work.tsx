import { ArrowUpRight } from "lucide-react";
import PortfolioSection from "../components/PortfolioSection";

export default function Work() {
  return (
    <main className="work-page">
      <PortfolioSection fullPage />
      <div className="p-container work-contact">
        <p>Have a project in mind?</p>
        <a className="work-action" href="https://wa.me/919515803954" target="_blank" rel="noopener noreferrer">
          Talk to Focsera <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </main>
  );
}
