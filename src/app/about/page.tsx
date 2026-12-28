import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the Slate & Shore Roofing architectural concept, craftsmanship standards, and pre-launch checklist.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 960 }}>
        <span className="eyebrow">About Slate &amp; Shore</span>
        <h1 className="serif-xl" style={{ marginTop: 10, marginBottom: 16 }}>
          Quiet rigor over loud sales claims.
        </h1>
        <p className="lede" style={{ marginBottom: 38 }}>
          Slate &amp; Shore Roofing is a fictional concept brand developed by HK
          Labs to demonstrate how a roofing contractor can project architectural
          trust and turn informed homeowners into qualified inspection requests.
        </p>

        <div className="grid-2" style={{ marginBottom: 36 }}>
          <div className="editorial-card">
            <span className="card-index">Site Discipline</span>
            <h2 className="serif-md">Property care standards</h2>
            <ul className="check-list">
              {[
                "Landscaping & siding drop-protection before tear-off",
                "Clear photo documentation of concealed decking repairs",
                "Daily magnet sweep around driveways and walkways",
                "Weather-monitored scheduling with written updates",
              ].map((item) => (
                <li key={item}>
                  <Check size={15} color="var(--bronze)" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="editorial-card">
            <span className="card-index">Production Handover</span>
            <h2 className="serif-md">Items to replace before launch</h2>
            <ul className="check-list">
              {[
                "Real completed project photography & locations",
                "Verified contractor license & liability insurance details",
                "Written manufacturer & workmanship warranty documents",
                "Connected CRM / email delivery endpoint on /contact",
              ].map((item) => (
                <li key={item}>
                  <Check size={15} color="var(--slate)" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Link href="/contact" className="btn btn-dark">
          <span>Preview Inspection Brief</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
