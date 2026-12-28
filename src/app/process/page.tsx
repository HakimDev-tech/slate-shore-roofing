import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Five-step homeowner process from initial visual inspection through protected installation and final walkthrough.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 960 }}>
        <span className="eyebrow">How We Work</span>
        <h1 className="serif-xl" style={{ marginTop: 10, marginBottom: 16 }}>
          Measured steps. Respect for your property.
        </h1>
        <p className="lede" style={{ marginBottom: 42 }}>
          Roofing is disruptive when poorly planned. This five-stage workflow
          keeps homeowners informed about materials, daily cleanup, and weather
          contingencies from start to finish.
        </p>

        <div style={{ display: "grid", gap: 18, marginBottom: 40 }}>
          {processSteps.map((s) => (
            <article
              key={s.step}
              className="editorial-card"
              style={{ flexDirection: "row", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}
            >
              <span className="mono" style={{ fontSize: "0.85rem", color: "var(--bronze)", minWidth: 68 }}>
                {s.step} / 05
              </span>
              <div style={{ flex: 1, minWidth: 240 }}>
                <h2 className="serif-md" style={{ marginBottom: 6 }}>
                  {s.title}
                </h2>
                <p>{s.description}</p>
              </div>
            </article>
          ))}
        </div>

        <Link href="/contact" className="btn btn-dark">
          <span>Start with Step 01 — Inspection Brief</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
