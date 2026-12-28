import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <strong
              style={{
                fontFamily: "var(--font-serif), serif",
                fontSize: "1.5rem",
                fontWeight: 500,
                display: "block",
                marginBottom: 10,
              }}
            >
              Slate &amp; Shore Roofing
            </strong>
            <p style={{ color: "#b7c2cb", fontSize: "0.9rem", maxWidth: "34ch" }}>
              Architectural residential and commercial roofing concept created
              by HK Labs.
            </p>
          </div>

          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              <li><Link href="/services#roof-replacement">Roof Replacement</Link></li>
              <li><Link href="/services#roof-repair">Roof Repair</Link></li>
              <li><Link href="/services#inspections">Roof Inspections</Link></li>
              <li><Link href="/services#storm-damage">Storm Damage</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><Link href="/projects">Project Archive</Link></li>
              <li><Link href="/process">Our Process</Link></li>
              <li><Link href="/about">About &amp; Standards</Link></li>
              <li><Link href="/contact">Request Inspection</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Notice</h3>
            <ul>
              <li style={{ color: "#b7c2cb", fontSize: "0.86rem" }}>
                Fictional concept portfolio
              </li>
              <li style={{ color: "#b7c2cb", fontSize: "0.86rem" }}>
                No live backend delivery connected
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{SITE_NAME} — Concept website by HK Labs</span>
          <span>
            Studio showcase:{" "}
            <a href="https://hk-labs.vercel.app" style={{ color: "#dce4ea" }}>
              hk-labs.vercel.app
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
