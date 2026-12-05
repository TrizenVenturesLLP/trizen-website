import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CurvedLensCarousel from "@/components/marketing/CurvedLensCarousel";
import { getWebpImageSource } from "@/lib/optimizedImages";
import { homeCaseStudyProjects } from "@/content/homeCaseStudies";
import type { HomeCaseStudyCategory } from "@/content/homeCaseStudies";
import "./HomeCaseStudies.css";

const filters: ("All" | HomeCaseStudyCategory)[] = [
  "All",
  "Healthcare",
  "E-commerce",
  "Education",
  "Workforce Ops",
  "WhatsApp Ops",
  "Community",
];

const HomeCaseStudies = () => {
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const visibleProjects = useMemo(
    () =>
      activeFilter === "All"
        ? homeCaseStudyProjects
        : homeCaseStudyProjects.filter(
            (project) => project.category === activeFilter
          ),
    [activeFilter]
  );
  const carouselSlides = useMemo(
    () =>
      visibleProjects.map((project) => ({
        title: project.title,
        image: getWebpImageSource(project.image),
        alt: `${project.title} project preview`,
      })),
    [visibleProjects]
  );

  const openProject = (index: number) => {
    const project = visibleProjects[index];
    if (!project) return;

    if (project.external) {
      window.open(project.url, "_blank", "noopener,noreferrer");
    } else {
      window.location.assign(project.url);
    }
  };

  const renderRow = (projects: typeof visibleProjects) =>
    projects.length > 0 ? (
      <div className="case-studies__flex-row">
        <CurvedLensCarousel
          slides={carouselSlides}
          wheelTargetRef={sectionRef}
          onSelect={openProject}
        />
      </div>
    ) : null;

  return (
    <section
      ref={sectionRef}
      className="case-studies"
      aria-labelledby="home-case-studies-title"
    >
      <div className="case-studies__inner">
        <header className="case-studies__header">
          <div className="case-studies__intro">
            <h2 id="home-case-studies-title">Our work</h2>
            <Link className="case-studies__all-link" to="/case-studies">
              See all case studies <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div
            className="case-studies__filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                className={
                  activeFilter === filter
                    ? "case-studies__filter is-active"
                    : "case-studies__filter"
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </header>

        <div className="case-studies__flex-wall" aria-label="Selected work projects">
          {renderRow(visibleProjects)}
        </div>

        <div className="case-studies__count-row">
          <span>{visibleProjects.length} projects</span>
          <span className="case-studies__desktop-hint">
            {visibleProjects.length > 10
              ? "Scroll to explore pairs"
              : "Scroll to explore projects"}
          </span>
          <span className="case-studies__mobile-hint">Swipe to explore pairs</span>
        </div>
      </div>
    </section>
  );
};

export default HomeCaseStudies;
