import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { getProjectBySlug } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  const title = project?.title || siteConfig.company.name;
  const subtitle = project
    ? `${project.category.toUpperCase()} · ${project.location}`
    : siteConfig.company.tagline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111315",
          color: "#ffffff",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#f59e0b",
            fontWeight: 700,
          }}
        >
          <span>{siteConfig.company.name.toUpperCase()}</span>
          <span>{siteConfig.company.licenseNumber}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 24, color: "#fbbf24", fontWeight: 600 }}>{subtitle}</span>
          <span style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1 }}>{title}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#cbd5e1",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 24,
          }}
        >
          <span>{siteConfig.contact.phoneDisplay}</span>
          <span>{siteConfig.contact.address.city}, {siteConfig.contact.address.state}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
