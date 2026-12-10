import type { ReactNode } from "react";

interface ProjectCardProps {
  title: string;
  ariaLabel: string;
  image?: {
    src: string;
    alt: string;
    background?: string;
  };
  children?: ReactNode;
}

/**
 * Framed Atmospheric Blue showcase card used in Deep Navy project bands
 * across Labs, Ventures, and Nexus.
 */
export function ProjectCard({
  title,
  ariaLabel,
  image,
  children,
}: ProjectCardProps) {
  return (
    <figure
      className="project-card reveal"
      aria-label={ariaLabel}
      style={{
        margin: 0,
        padding: "20px",
        border: "1px solid var(--line)",
        borderRadius: "6px",
        background: "rgba(36, 94, 166, 0.18)",
      }}
    >
      <div
        className="mono"
        style={{
          fontSize: "11px",
          letterSpacing: "0.08em",
          color: "var(--accent)",
          paddingBottom: "14px",
          borderBottom: "1px solid var(--line)",
        }}
      >
        {title}
      </div>
      {image ? (
        <div
          style={{
            marginTop: "16px",
            border: "1px solid var(--line)",
            borderRadius: "4px",
            overflow: "hidden",
            background: image.background ?? "#121417",
          }}
        >
          <img
            src={image.src}
            alt={image.alt}
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "16 / 10",
              objectFit: "cover",
            }}
          />
        </div>
      ) : (
        <div style={{ marginTop: "16px" }}>{children}</div>
      )}
    </figure>
  );
}
