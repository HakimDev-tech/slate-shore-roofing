import type { Metadata } from "next";
import { InspectionForm } from "@/components/inspection-form";

export const metadata: Metadata = {
  title: "Request Inspection",
  description:
    "Prepare a structured roofing inspection or replacement estimate brief for Slate & Shore Roofing.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ material?: string }>;
}) {
  const { material } = await searchParams;

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 900 }}>
        <span className="eyebrow">Contact &amp; Inspections</span>
        <h1 className="serif-xl" style={{ marginTop: 10, marginBottom: 14 }}>
          Request a roof inspection or estimate.
        </h1>
        <p className="lede" style={{ marginBottom: 30 }}>
          Share property details and material preferences to preview the
          structured homeowner brief. Nothing is submitted over the network.
        </p>

        <InspectionForm initialMaterial={material} />
      </div>
    </section>
  );
}
