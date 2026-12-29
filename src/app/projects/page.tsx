import type { Metadata } from "next";
import { ProjectGallery } from "@/components/project-gallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Filterable archive of architectural residential and commercial roofing concept studies.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Project Archive</span>
        <h1 className="serif-xl" style={{ marginTop: 10, marginBottom: 14 }}>
          Architectural roofing studies.
        </h1>
        <p className="lede" style={{ marginBottom: 30 }}>
          Filter concept entries by sector or material. Each plate is designed
          to hold field photography when deployed for a live contractor.
        </p>
        <ProjectGallery />
      </div>
    </section>
  );
}
