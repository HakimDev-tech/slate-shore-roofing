import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { materialOptions, roofingServices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Roofing Services",
  description:
    "Roof replacement, precision leak repair, inspections, storm-damage documentation, and architectural material comparisons.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Services &amp; Materials</span>
        <h1 className="serif-xl" style={{ marginTop: 10, marginBottom: 16 }}>
          Complete roofing scope, clearly specified.
        </h1>
        <p className="lede" style={{ marginBottom: 44 }}>
          Every recommendation is tied to roof slope, ventilation balance,
          drainage paths, and long-term maintenance expectations.
        </p>

        <div className="grid-2" style={{ marginBottom: 56 }}>
          {roofingServices.map((service) => (
            <article className="editorial-card" id={service.id} key={service.id} style={{ scrollMarginTop: 100 }}>
              <span className="card-index">{service.index} / {service.subtitle}</span>
              <h2 className="serif-md">{service.title}</h2>
              <p>{service.description}</p>
              <ul className="check-list">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={15} color="var(--bronze)" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "auto", paddingTop: 10 }}>
                <Link href="/contact" className="btn btn-outline btn-sm">
                  <span>Request inspection for {service.title.toLowerCase()}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <span className="eyebrow">Material Comparison</span>
        <h2 className="serif-lg" style={{ marginTop: 8, marginBottom: 20 }}>
          Four proven exterior finishes.
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Profile</th>
                <th>Ideal For</th>
                <th>Horizon</th>
                <th>Maintenance</th>
              </tr>
            </thead>
            <tbody>
              {materialOptions.map((m) => (
                <tr key={m.name}>
                  <td><strong>{m.name}</strong></td>
                  <td>{m.profile}</td>
                  <td>{m.idealFor}</td>
                  <td>{m.serviceHorizon}</td>
                  <td>{m.maintenance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
