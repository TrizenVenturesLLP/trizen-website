import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { homeCaseStudyProjects } from "@/content/homeCaseStudies";
import type { HomeCaseStudyCategory } from "@/content/homeCaseStudies";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import "./HomeCaseStudies.css";

const filters: ("All" | HomeCaseStudyCategory)[] = [
  "All",
  "Healthcare",
  "E-commerce",
  "Real estate",
  "AI",
];
const CARD_GAP = 20;

const HomeCaseStudies = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const visibleProjects = useMemo(
    () =>
      activeFilter === "All"
        ? homeCaseStudyProjects
        : homeCaseStudyProjects.filter(
            (project) => project.category === activeFilter
          ),
    [activeFilter]
  );
  const visiblePositions = useMemo(
    () =>
      new Map(
        visibleProjects.map((project, index) => [
          project.title,
          { index, column: Math.floor(index / 2), row: index % 2 },
        ])
      ),
    [visibleProjects]
  );
  const columnCount = Math.ceil(visibleProjects.length / 2);
  const sectionScreens = Math.max(2.5, 1 + columnCount * 0.28);
  const isPinned = isDesktop && !prefersReducedMotion;
  const renderCycles = isPinned ? [-1, 0, 1] : [0];

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const updatePreferences = () => {
      setIsDesktop(desktopQuery.matches);
    };

    updatePreferences();
    desktopQuery.addEventListener("change", updatePreferences);

    return () => {
      desktopQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const wall = wallRef.current;
    const progressFill = progressRef.current;
    if (!section || !wall || !progressFill) return;

    let targetProgress = 0;
    let easedProgress = 0;
    let lastFrameTime = 0;
    let hasInitialProgress = false;
    let frameId = 0;
    const cards = Array.from(
      wall.querySelectorAll<HTMLElement>(".case-studies__card")
    );

    const setProgress = (progress: number) => {
      progressFill.style.transform = `scaleX(${progress})`;
      progressFill.parentElement?.setAttribute(
        "aria-valuenow",
        String(Math.round(progress * 100))
      );
    };

    const updateTargetProgress = () => {
      if (!isPinned) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrollRange = section.offsetHeight - window.innerHeight;
      targetProgress =
        scrollRange > 0
          ? Math.min(
              1,
              Math.max(0, (window.scrollY - sectionTop) / scrollRange)
            )
          : 0;
      if (!hasInitialProgress) {
        easedProgress = targetProgress;
        hasInitialProgress = true;
      }
      if (!frameId) {
        lastFrameTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const animate = (timestamp: number) => {
      frameId = 0;
      const frameDuration = lastFrameTime ? timestamp - lastFrameTime : 16;
      lastFrameTime = timestamp;
      const easing = 1 - Math.exp(-frameDuration / 100);
      easedProgress += (targetProgress - easedProgress) * easing;
      if (Math.abs(targetProgress - easedProgress) < 0.001) {
        easedProgress = targetProgress;
      }

      const wallHeight = wall.clientHeight;
      const wallWidth = wall.clientWidth;
      const cardWidth = cards[0]?.offsetWidth ?? 230;
      const step = cardWidth + CARD_GAP;
      const cycleTravel = columnCount * step;
      const startOffset = (wallWidth - cardWidth) / 2 - CARD_GAP / 2;

      cards.forEach((card) => {
        if (card.dataset.visible !== "true") return;
        const column = Number(card.dataset.column);
        const row = Number(card.dataset.row);
        const x = column * step - startOffset - cycleTravel * easedProgress;
        const y = row === 0 ? -wallHeight * 0.25 : wallHeight * 0.25;
        const curve = Math.max(-1, Math.min(1, x / (wallWidth * 0.5)));
        const scale = 0.86 + Math.abs(curve) * 0.14;
        const rotateY = -curve * 18;
        const rotateX = row === 0 ? -3 : 3;

        card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`;
      });

      setProgress(isPinned ? easedProgress : targetProgress);
      if (Math.abs(targetProgress - easedProgress) >= 0.001) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const updateMobileProgress = () => {
      if (isPinned) return;
      const maxScroll = wall.scrollWidth - wall.clientWidth;
      const progress = maxScroll > 0 ? wall.scrollLeft / maxScroll : 0;
      targetProgress = progress;
      setProgress(progress);
    };

    if (isPinned) {
      updateTargetProgress();
      window.addEventListener("scroll", updateTargetProgress, {
        passive: true,
      });
      window.addEventListener("resize", updateTargetProgress);
    } else {
      cards.forEach((card) => {
        card.style.transform = "";
      });
      updateMobileProgress();
      wall.addEventListener("scroll", updateMobileProgress, {
        passive: true,
      });
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      if (isPinned) {
        window.removeEventListener("scroll", updateTargetProgress);
        window.removeEventListener("resize", updateTargetProgress);
      } else {
        wall.removeEventListener("scroll", updateMobileProgress);
      }
    };
  }, [activeFilter, columnCount, isPinned, visiblePositions]);

  const handleFilter = (filter: (typeof filters)[number]) => {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
  };

  return (
    <section
      ref={sectionRef}
      className="case-studies"
      aria-labelledby="home-case-studies-title"
      data-pinned={isPinned}
      style={{ height: isPinned ? `${sectionScreens * 100}vh` : undefined }}
    >
      <div
        className={`case-studies__sticky${isPinned ? " is-pinned" : ""}`}
        data-reduced-motion={prefersReducedMotion}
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
                  onClick={() => handleFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </header>

          <div
            ref={wallRef}
            className="case-studies__wall"
            aria-label="Selected work projects"
          >
            <div className="case-studies__track">
              {renderCycles.flatMap((cycle) =>
                homeCaseStudyProjects.map((project, index) => {
                  const position = visiblePositions.get(project.title);
                  const isVisible = Boolean(position);
                  const isPrimaryCopy = cycle === 0;
                  const layoutIndex = position?.index ?? index;
                  const column =
                    cycle * columnCount +
                    (position?.column ?? Math.floor(index / 2));
                  const row = position?.row ?? index % 2;
                  const metadata = project.industry;
                  const status =
                    project.status === "live" ? "Live" : "Coming soon";

                  return (
                    <Link
                      key={`${cycle}-${project.title}`}
                      to={project.url}
                      className={`case-studies__card${isVisible ? "" : " is-filtered-out"}`}
                      data-visible={isVisible}
                      data-layout-index={layoutIndex}
                      data-column={column}
                      data-row={row}
                      tabIndex={isVisible && isPrimaryCopy ? 0 : -1}
                      aria-hidden={!isVisible || !isPrimaryCopy}
                      aria-label={
                        isPrimaryCopy
                          ? `${project.title}. ${project.outcome}. ${metadata}. ${status}.`
                          : undefined
                      }
                    >
                      <span className="case-studies__card-shell">
                        <span className="case-studies__preview">
                          <img
                            src={project.image}
                            alt={`Original illustrative project visual for ${project.industry}`}
                            loading="lazy"
                            width="960"
                            height="720"
                          />
                          <span className="case-studies__category">
                            {project.category}
                          </span>
                          <span className="case-studies__metadata">
                            {metadata}
                          </span>
                          {project.status === "coming-soon" && (
                            <span className="case-studies__status">
                              Coming soon
                            </span>
                          )}
                        </span>
                        <span className="case-studies__copy">
                          <span className="case-studies__title">
                            {project.title}
                          </span>
                          <span className="case-studies__outcome">
                            {project.outcome}
                          </span>
                        </span>
                      </span>
                    </Link>
                  );
                })
              )}
            </div>
          </div>

          <div className="case-studies__progress-row">
            <span className="case-studies__count">
              {visibleProjects.length} projects
            </span>
            <div
              className="case-studies__progress"
              role="progressbar"
              aria-label="Project wall scroll progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={0}
            >
              <div ref={progressRef} className="case-studies__progress-fill" />
            </div>
            <span className="case-studies__scroll-label">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCaseStudies;
