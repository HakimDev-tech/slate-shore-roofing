"use client";

import { useState } from "react";
import { AlertCircle, Check, Copy } from "lucide-react";

export function InspectionForm({ initialMaterial }: { initialMaterial?: string }) {
  const [propertyType, setPropertyType] = useState("Residential home");
  const [serviceType, setServiceType] = useState("Roof Inspection");
  const [material, setMaterial] = useState(initialMaterial || "Not sure / Recommend");
  const [roofAge, setRoofAge] = useState("15–20 years");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPreview(
      [
        "SLATE & SHORE ROOFING — LOCAL INSPECTION BRIEF (NOT SENT)",
        `Property: ${propertyType}`,
        `Request: ${serviceType}`,
        `Material interest: ${material}`,
        `Approx. roof age: ${roofAge}`,
        `Contact: ${name || "Not provided"} | ${email || "No email"}`,
        `Notes: ${notes.trim() || "None"}`,
      ].join("\n")
    );
    setCopied(false);
  }

  async function handleCopy() {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div className="notice-box" role="note">
        <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
        <div>
          <strong>Concept form — no message is transmitted:</strong> Submitting
          creates a structured local brief preview only. Connect a verified
          email or CRM endpoint before accepting live inspection requests.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="editorial-card">
        <div className="form-grid">
          <div className="field">
            <label htmlFor="ss-service">Service requested</label>
            <select
              id="ss-service"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option>Roof Inspection</option>
              <option>Roof Replacement Estimate</option>
              <option>Targeted Leak Repair</option>
              <option>Storm Damage Assessment</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="ss-property">Property type</label>
            <select
              id="ss-property"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option>Residential home</option>
              <option>Historic / slate residence</option>
              <option>Commercial / multi-unit</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="ss-material">Preferred or current material</label>
            <select
              id="ss-material"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
            >
              <option>Not sure / Recommend</option>
              <option>Slate</option>
              <option>Standing Seam</option>
              <option>Architectural Shingle</option>
              <option>Cedar Shake</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="ss-age">Approximate roof age</label>
            <select
              id="ss-age"
              value={roofAge}
              onChange={(e) => setRoofAge(e.target.value)}
            >
              <option>Under 10 years</option>
              <option>10–15 years</option>
              <option>15–20 years</option>
              <option>20+ years</option>
              <option>Unknown</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="ss-name">Full name</label>
            <input
              id="ss-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Jordan Ellis"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="ss-email">Email</label>
            <input
              id="ss-email"
              type="email"
              required
              autoComplete="email"
              placeholder="jordan@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field field-full">
            <label htmlFor="ss-notes">Property notes or concerns</label>
            <textarea
              id="ss-notes"
              placeholder="Mention active leaks, skylight/chimney work, recent storm events, or preferred inspection days..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginTop: 8 }}>
          <button type="submit" className="btn btn-dark">
            Preview Inspection Brief (Local Only)
          </button>
          <span style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>
            Zero data is sent or stored.
          </span>
        </div>
      </form>

      {preview && (
        <div className="brief-preview" role="region" aria-label="Local inspection brief preview">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <strong className="mono" style={{ fontSize: "0.78rem" }}>
              LOCAL BRIEF GENERATED — NOT SENT
            </strong>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy brief"}</span>
            </button>
          </div>
          <pre>{preview}</pre>
        </div>
      )}
    </div>
  );
}
