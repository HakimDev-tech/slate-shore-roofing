"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { roofingProjects } from "@/lib/data";

const filterOptions = [
  "All",
  "Residential",
  "Commercial",
  "Slate",
  "Standing Seam",
] as const;

export function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof filterOptions)[number]>("All");

  const visible =
    filter === "All"
      ? roofingProjects
      : roofingProjects.filter(
          (p) => p.category === filter || p.material === filter
        );

  return (
    <div>
      <div className="filter-row" role="group" aria-label="Filter roofing projects">
        {filterOptions.map((option) => (
          <button
            type="button"
            key={option}
            className={`filter-btn ${filter === option ? "is-active" : ""}`}
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {visible.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-visual" style={{ background: project.tone }}>
              <div className="project-meta">
                <span>{project.code}</span>
                <span>{project.material}</span>
              </div>
              <div>
                <span className="mono" style={{ fontSize: "0.7rem", color: "#d7e0e6" }}>
                  {project.locationLabel} · Replace with field photo
                </span>
              </div>
            </div>
            <div className="project-body">
              <div className="project-meta" style={{ color: "var(--bronze)" }}>
                <span>{project.category}</span>
                <span>Concept study</span>
              </div>
              <h2 className="serif-md">{project.title}</h2>
              <p>{project.summary}</p>
              <p className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
                {project.scope}
              </p>
              <div style={{ paddingTop: 6 }}>
                <Link
                  href={`/contact?material=${encodeURIComponent(project.material)}`}
                  className="btn btn-outline btn-sm"
                >
                  <span>Discuss similar finish</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
