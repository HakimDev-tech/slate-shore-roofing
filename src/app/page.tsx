import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  materialOptions,
  processSteps,
  roofingProjects,
  roofingServices,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Residential &amp; Commercial Roofing</span>
            <h1 className="serif-xl">
              Built to weather time, wind, and coastal light.
            </h1>
            <p className="lede">
              Slate &amp; Shore pairs architectural material discipline with
              clear homeowner guidance—so every roof replacement, repair, or
              inspection begins with honest scope and lasting craft.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-dark">
                <span>Request an Inspection</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/projects" className="btn btn-outline">
                Explore Concept Projects
              </Link>
            </div>
            <p className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
              Architectural concept website by HK Labs · Fictional contractor
            </p>
          </div>

          <aside className="arch-plate" aria-label="Material specification highlight">
            <div className="arch-plate-top">
              <span>Plate 01 / Study</span>
              <span style={{ color: "var(--bronze-light)" }}>Slate &amp; Metal</span>
            </div>
            <div className="arch-plate-bottom">
              <span className="mono" style={{ fontSize: "0.7rem", color: "var(--bronze-light)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Architectural Focus
              </span>
              <h2 className="serif-md" style={{ marginTop: 8 }}>
                Clean lines, sealed valleys, documented protection.
              </h2>
              <p>
                Concept plate — designed to be replaced with high-resolution
                field photography upon client onboarding.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-card">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">01 / Services</span>
              <h2 className="serif-lg" style={{ marginTop: 8 }}>
                Thoughtful protection at every stage.
              </h2>
            </div>
            <Link href="/services" className="btn btn-outline btn-sm">
              <span>All services &amp; materials</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-2">
            {roofingServices.map((service) => (
              <article className="editorial-card" key={service.id}>
                <span className="card-index">{service.index} / {service.subtitle}</span>
                <h3 className="serif-md">{service.title}</h3>
                <p>{service.description}</p>
                <ul className="check-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={15} color="var(--bronze)" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">02 / Selected Studies</span>
              <h2 className="serif-lg" style={{ marginTop: 8 }}>
                Roofing silhouettes &amp; finish studies.
              </h2>
            </div>
            <Link href="/projects" className="btn btn-outline btn-sm">
              <span>Filter project archive</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-2">
            {roofingProjects.slice(0, 2).map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-visual" style={{ background: project.tone }}>
                  <div className="project-meta">
                    <span>{project.code}</span>
                    <span>{project.material}</span>
                  </div>
                  <span className="mono" style={{ fontSize: "0.7rem", color: "#d7e0e6" }}>
                    {project.locationLabel}
                  </span>
                </div>
                <div className="project-body">
                  <span className="card-index">{project.category}</span>
                  <h3 className="serif-md">{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-card">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">03 / Material Guide</span>
              <h2 className="serif-lg" style={{ marginTop: 8 }}>
                Compare common roofing systems.
              </h2>
            </div>
            <p className="lede" style={{ maxWidth: "46ch", fontSize: "0.95rem" }}>
              High-level comparison to frame homeowner conversations before a
              site inspection.
            </p>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Profile</th>
                  <th>Best Suited For</th>
                  <th>Maintenance</th>
                </tr>
              </thead>
              <tbody>
                {materialOptions.map((m) => (
                  <tr key={m.name}>
                    <td><strong>{m.name}</strong></td>
                    <td>{m.profile}</td>
                    <td>{m.idealFor}</td>
                    <td>{m.maintenance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">04 / Homeowner Process</span>
              <h2 className="serif-lg" style={{ marginTop: 8 }}>
                Clear expectations from inspection to cleanup.
              </h2>
            </div>
            <Link href="/process" className="btn btn-bronze btn-sm">
              Read full process
            </Link>
          </div>

          <div className="process-row">
            {processSteps.map((s) => (
              <div className="process-step" key={s.step}>
                <span className="mono" style={{ fontSize: "0.72rem", color: "var(--bronze-light)" }}>
                  {s.step} / 05
                </span>
                <h3 className="serif-md" style={{ fontSize: "1.3rem" }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: "0.88rem" }}>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <div>
            <span className="eyebrow">Ready to review your roof?</span>
            <h2 className="serif-lg" style={{ marginTop: 8 }}>
              Prepare an inspection brief in two minutes.
            </h2>
          </div>
          <Link href="/contact" className="btn btn-dark">
            <span>Request Inspection</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
