import type { ReactNode } from "react";

export function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

/** Pill button with a round arrow that slides out and back in on hover. */
export function Btn({
  href,
  children,
  variant = "lime",
  size,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "lime" | "dark";
  size?: "lg";
  className?: string;
}) {
  const ext = href.startsWith("http");
  return (
    <a
      href={href}
      className={`btn btn-${variant} ${size === "lg" ? "btn-lg" : ""} ${className}`}
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <span className="btn-ico" aria-hidden="true">
        <Arrow size={size === "lg" ? 16 : 14} />
        <Arrow size={size === "lg" ? 16 : 14} />
      </span>
    </a>
  );
}
