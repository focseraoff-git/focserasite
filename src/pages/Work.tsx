import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import PortfolioCard from "../components/PortfolioCard";
import { portfolioProjects, type WorkCategory } from "../data/portfolio";
import "../design/portfolio.css";

const filters: { value: "all" | WorkCategory; label: string }[] = [
  { value: "all", label: "All projects" },
  { value: "brand", label: "Branding & websites" },
  { value: "social", label: "Social media & reels" },
  { value: "events", label: "Events & photography" },
];

export default function Work() {
  const [category, setCategory] = useState<"all" | WorkCategory>("all");
  const projects = category === "all"
    ? portfolioProjects
    : portfolioProjects.filter((project) => project.categories.includes(category));

  return (
    <div className="work-page">
      <header className="work-page-hero">
        <div className="p-container">
          <h1>Our work<span>.</span></h1>
          <p>Browse our client projects and see the services behind each one, from logos and websites to reels, photography, and event management.</p>
        </div>
      </header>
      <section className="p-container work-gallery" aria-labelledby="work-gallery-heading">
        <div className="work-gallery-heading">
          <h2 id="work-gallery-heading">Projects</h2>
          <p aria-live="polite">{projects.length} {projects.length === 1 ? "project" : "projects"}</p>
        </div>
        <div className="work-filters" role="group" aria-label="Filter projects by service">
          {filters.map(({ value, label }) => (
            <button type="button" key={value} onClick={() => setCategory(value)} aria-pressed={category === value}>
              {label}
            </button>
          ))}
        </div>
        <div className="work-grid">
          {projects.map((project) => <PortfolioCard key={project.id} project={project} />)}
        </div>
        <div className="work-contact">
          <p>Have a project in mind?</p>
          <a className="work-primary-link" href="https://wa.me/919515803954" target="_blank" rel="noopener noreferrer">
            Talk to Focsera <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
