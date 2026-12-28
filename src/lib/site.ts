export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://slate-shore-roofing.vercel.app";
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
export const SITE_NAME = "Slate & Shore Roofing";
export const SITE_DESCRIPTION =
  "Architectural residential and commercial roofing concepts covering roof replacement, repair, inspections, and storm-damage assessments.";

export function buildCanonicalUrl(path = ""): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
